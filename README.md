# AI-Based Urban Heat Prediction & Smart Green City Planning

This repository contains the complete machine learning pipeline and interactive React dashboard for the Urban Heat Prediction project. It analyzes satellite imagery (Landsat 8/9) to predict Land Surface Temperature (LST), classify heat hotspots, and provide actionable green-city planning recommendations for Mumbai and Pune.

## Features

- **Interactive Map:** Visualize over 13,000 processed spatial points across Mumbai and Pune.
- **Model Explainability:** Includes SHAP value visualizations explaining how XGBoost features (NDVI, NDBI, NDWI) impact predicted LST.
- **Recommendations Engine:** Rule-based prioritization of urban interventions (e.g., Tree Plantation, Cool Roofs, Blue-Green Infrastructure) based on priority scores.
- **Advanced Filtering:** Dynamic filtering by City, Year (2020-2025), Heat Level, and Priority.

## Data Flow Architecture

The dashboard is built entirely on a frontend/static architecture. It consumes pre-computed machine learning outputs that were processed in Python and converted to JSON.

**The ML model is trained and executed in Python. The React frontend does not run the `.pkl` model directly. It loads the generated prediction and analysis results.**

```text
Google Earth Engine
        ↓
Colab / Python notebooks
        ↓
Feature extraction and preprocessing
        ↓
ML model training and evaluation
        ↓
Predicted LST
        ↓
Heat classification
        ↓
Smart recommendations
        ↓
Processed CSV files
        ↓
Frontend JSON data
        ↓
React dashboard
        ↓
Heat Map / Analysis / AI Insights / Planning
```

*Note: The frontend map visualization uses a sampled subset (~20%) of the 13,000+ prediction data points to ensure smooth browser rendering performance, while still maintaining spatial accuracy and distribution.*

## ML Pipeline Methodology

The project was developed in an 8-week pipeline using Google Colab and Google Earth Engine (scripts available in `notebooks/`):
1. **Satellite Data:** Google Earth Engine + Landsat 8/9 thermal band acquisition
2. **Feature Engineering:** Extraction of LST, NDVI, NDBI, NDWI, lat, lon, year
3. **EDA:** Exploratory data analysis
4. **ML Model Comparison:** Linear Regression, Decision Tree, Random Forest, XGBoost
5. **Model Tuning + SHAP:** XGBoost Tuned selected (R² = 0.722, MAE = 3.076°C)
6. **LST Prediction:** Applied to full dataset for mapping
7. **Spatial Heatmaps:** Folium generated heatmaps
8. **Smart Recommendations:** Priority assignment and green-city recommendations

## Development & Setup

### Prerequisites
- Node.js v18+ 
- npm

### Installation & Run

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Deployment

To build the static dashboard for deployment (e.g., Vercel, Netlify):
```bash
cd frontend
npm run build
```
The output will be in `frontend/dist/`.

## Data Disclaimer

The recommendations are rule-based decision-support suggestions derived from satellite indicators and predicted land surface temperature. They are intended to support urban planning analysis and are not a substitute for detailed field surveys or engineering assessment. LST is land surface temperature, not air temperature. The study areas represent defined bounding regions for Mumbai and Pune.
