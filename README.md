# AI Sales Predictor

AI Sales Predictor is an intelligent, full-stack predictive marketing analytics platform designed to forecast sales volume, identify channel saturation, and optimize multi-channel advertising budgets with surgical precision.

Built with a high-performance **FastAPI** machine learning backend and a futuristic **Next.js** interactive dashboard, the system moves beyond basic linear projections by leveraging **Polynomial Regression** and **Sequential Least Squares Programming (SLSQP)** optimization.

---

## Key Features

- **Predictive Sales Forecasting**: Input ad spend across TV, Radio, and Newspaper channels to instantly compute non-linear projected sales.
- **Automated Budget Optimization**: Solves for maximum sales revenue under fixed spend constraints using SLSQP mathematical optimization.
- **Marginal Return & Saturation Analysis**: Evaluates channel elasticity and identifies diminishing returns before marketing dollars are wasted.
- **Custom Dataset Ingestion**: Upload custom historical advertising CSV data to automatically retrain the underlying polynomial models.
- **Model Diagnostics**: Inspect statistical performance metrics ($R^2$, RMSE, MAE) and model coefficients in real time.
- **Glassmorphism UI**: High-impact modern dashboard with smooth animations, dark neon aesthetic, dynamic charting, and responsive controls.

---

## Architecture & Technology Stack

### Frontend
- **Framework**: Next.js 16 (React 19, TypeScript, App Router)
- **Styling**: TailwindCSS 4, Custom Glassmorphism Design System
- **Animations**: Framer Motion
- **Data Visualization**: Recharts
- **Authentication**: NextAuth.js with bcrypt encryption
- **Database**: SQLite (built-in local database for user authentication)

### Machine Learning Backend
- **Framework**: FastAPI (Python 3.10+)
- **ML & Mathematics**: scikit-learn (PolynomialFeatures, LinearRegression), NumPy, SciPy (optimize.minimize), pandas
- **Server**: Uvicorn

---

## Project Structure

```
AI_Sales_Predictor/
├── ml_api/                    # FastAPI Machine Learning Backend
│   ├── main.py                # Core API endpoints & ML training engine
│   ├── poly_converter_v2.pkl  # Serialized PolynomialFeatures converter
│   └── poly_model_v2.pkl     # Serialized trained model
├── frontend/                  # Next.js Full-Stack Application
│   ├── app/                   # Next.js App Router pages & API proxies
│   ├── components/            # Reusable UI components (Sidebar, Header, etc.)
│   ├── lib/                   # Authentication & Database helpers
│   └── package.json           # Frontend dependencies
├── LICENSE                    # MIT License
└── README.md                  # System Documentation
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+

---

### 1. Setting Up the ML Backend

Navigate to the `ml_api` directory and set up Python dependencies:

```bash
cd ml_api

# Create virtual environment (optional but recommended)
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn scikit-learn numpy pandas scipy joblib pydantic
```

Run the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

The ML API will start running at `http://127.0.0.1:8000`.

---

### 2. Setting Up the Frontend

Navigate to the `frontend` directory:

```bash
cd ../frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open `http://localhost:3000` in your browser to view the application.

---

## API Documentation

### Backend Endpoints (`http://127.0.0.1:8000`)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/predict` | `POST` | Accepts `{ tv, radio, newspaper }` spend and returns predicted sales & marginal returns. |
| `/optimize` | `POST` | Accepts `{ total_budget }` and calculates optimal spend allocation across channels. |
| `/train` | `POST` | Uploads a CSV dataset with columns `TV, Radio, Newspaper, Sales` and retrains the model. |
| `/diagnostics` | `GET` | Returns model metrics ($R^2$, RMSE, MAE), polynomial equation terms, and feature elasticity. |
| `/curve` | `GET` | Generates response curve data points across balanced budget allocations. |

---

## License

This project is licensed under the [MIT License](LICENSE).
