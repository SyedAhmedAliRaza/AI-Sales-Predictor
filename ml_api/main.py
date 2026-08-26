from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
from scipy.optimize import minimize
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model_state = {
    "model": None,
    "converter": None,
    "metrics": {},
    "coefficients": [],
    "feature_names": []
}

def init_default_model():
    np.random.seed(42)
    tv = np.random.uniform(0, 300, 200)
    radio = np.random.uniform(0, 50, 200)
    news = np.random.uniform(0, 100, 200)
    sales = 5 + 0.05 * tv + 0.1 * radio + 0.005 * news + 0.001 * (tv * radio) - 0.0001 * (tv ** 2) + np.random.normal(0, 1.5, 200)
    
    df = pd.DataFrame({"TV": tv, "Radio": radio, "Newspaper": news, "Sales": sales})
    train_model_from_df(df)

def train_model_from_df(df: pd.DataFrame):
    X = df[['TV', 'Radio', 'Newspaper']].values
    y = df['Sales'].values
    
    converter = PolynomialFeatures(degree=2, include_bias=False)
    X_poly = converter.fit_transform(X)
    
    model = LinearRegression()
    model.fit(X_poly, y)
    
    y_pred = model.predict(X_poly)
    r2 = r2_score(y, y_pred)
    rmse = np.sqrt(mean_squared_error(y, y_pred))
    mae = mean_absolute_error(y, y_pred)
    
    X_mean = np.mean(X, axis=0).reshape(1, -1)
    
    def predict_func(x):
        return model.predict(converter.transform(x))[0]
    
    delta = 1.0
    elast_tv = (predict_func(X_mean + np.array([[delta, 0, 0]])) - predict_func(X_mean)) / delta
    elast_rad = (predict_func(X_mean + np.array([[0, delta, 0]])) - predict_func(X_mean)) / delta
    elast_news = (predict_func(X_mean + np.array([[0, 0, delta]])) - predict_func(X_mean)) / delta
    
    model_state["model"] = model
    model_state["converter"] = converter
    model_state["metrics"] = {"r2": r2, "rmse": rmse, "mae": mae}
    model_state["coefficients"] = model.coef_.tolist()
    model_state["intercept"] = model.intercept_
    model_state["feature_names"] = converter.get_feature_names_out(['TV', 'Radio', 'Newspaper']).tolist()
    model_state["elasticity"] = {"TV": elast_tv, "Radio": elast_rad, "Newspaper": elast_news}

    joblib.dump(converter, 'poly_converter_v2.pkl')
    joblib.dump(model, 'poly_model_v2.pkl')

try:
    model_state["converter"] = joblib.load('poly_converter_v2.pkl')
    model_state["model"] = joblib.load('poly_model_v2.pkl')
    init_default_model() 
except:
    init_default_model()

class PredictRequest(BaseModel):
    tv: float
    radio: float
    newspaper: float

@app.post("/predict")
def predict_sales(req: PredictRequest):
    if not model_state["model"]:
        raise HTTPException(500, "Model not initialized")
    
    x = np.array([[req.tv, req.radio, req.newspaper]])
    x_poly = model_state["converter"].transform(x)
    pred_sales = model_state["model"].predict(x_poly)[0]
    
    delta = 0.1
    m_tv = (model_state["model"].predict(model_state["converter"].transform(x + np.array([[delta, 0, 0]])))[0] - pred_sales) / delta
    m_rad = (model_state["model"].predict(model_state["converter"].transform(x + np.array([[0, delta, 0]])))[0] - pred_sales) / delta
    m_news = (model_state["model"].predict(model_state["converter"].transform(x + np.array([[0, 0, delta]])))[0] - pred_sales) / delta
    
    return {
        "predicted_sales": float(pred_sales),
        "marginal_returns": {
            "tv": float(m_tv),
            "radio": float(m_rad),
            "newspaper": float(m_news)
        }
    }

class OptimizeRequest(BaseModel):
    total_budget: float

@app.post("/optimize")
def optimize_budget(req: OptimizeRequest):
    if not model_state["model"]:
        raise HTTPException(500, "Model not initialized")
    
    def obj_func(x):
        x_poly = model_state["converter"].transform(x.reshape(1, -1))
        return -model_state["model"].predict(x_poly)[0]

    cons = ({'type': 'eq', 'fun': lambda x: np.sum(x) - req.total_budget})
    bnds = ((0, req.total_budget), (0, req.total_budget), (0, req.total_budget))
    x0 = np.array([req.total_budget/3, req.total_budget/3, req.total_budget/3])
    
    res = minimize(obj_func, x0, method='SLSQP', bounds=bnds, constraints=cons)
    
    if not res.success:
        raise HTTPException(500, f"Optimization failed: {res.message}")
        
    optimal_sales = -res.fun
    opt_tv, opt_rad, opt_news = res.x
    
    return {
        "optimal_sales": float(optimal_sales),
        "allocation": {
            "tv": float(opt_tv),
            "radio": float(opt_rad),
            "newspaper": float(opt_news)
        }
    }

@app.post("/train")
async def upload_and_train(file: UploadFile = File(...)):
    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        required_cols = ['TV', 'Radio', 'Newspaper', 'Sales']
        if not all(col in df.columns for col in required_cols):
            raise ValueError(f"CSV must contain columns: {required_cols}")
        
        train_model_from_df(df)
        return {"status": "success", "metrics": model_state["metrics"]}
    except Exception as e:
        raise HTTPException(400, f"Error processing dataset: {str(e)}")

@app.get("/diagnostics")
def get_diagnostics():
    return {
        "metrics": model_state["metrics"],
        "equation": {
            "intercept": float(model_state.get("intercept", 0)),
            "coefficients": model_state["coefficients"],
            "features": model_state["feature_names"]
        },
        "elasticity": model_state.get("elasticity", {})
    }

@app.get("/curve")
def get_curve():
    budgets = np.linspace(0, 1000, 50)
    curve_data = []
    for b in budgets:
        x = np.array([[b*0.5, b*0.3, b*0.2]])
        x_poly = model_state["converter"].transform(x)
        sales = model_state["model"].predict(x_poly)[0]
        curve_data.append({"budget": float(b), "sales": float(sales)})
    return {"curve": curve_data}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
