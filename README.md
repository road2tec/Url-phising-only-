# 🛡️ PhishGuard Pro - Advanced Security Intelligence Console
> **Next-Gen Phishing & Social Engineering Detection System**

PhishGuard Pro is an enterprise-grade cybersecurity platform designed to identify, analyze, and block digital threats in real-time. It combines a state-of-the-art **Hybrid Analysis Engine** (Machine Learning + Heuristic Rules) with a premium, sleek **"Security Console"** interface.

---

## 🏗️ System Architecture

### 🖥️ Frontend (The Console)
- **Framework**: `React 18` + `Vite` (Blazing fast performance)
- **Styling**: `Tailwind CSS` (Utility-first design)
- **Animations**: `Framer Motion` (Smooth, professional transitions)
- **Visualization**: `Recharts` (Data-dense analytics charts)
- **Icons**: `Lucide React` (Clean, modern iconography)
- **State Management**: `Context API` + `LocalStorage` (for offline history)

### ⚙️ Backend (The Core)
- **API Framework**: `FastAPI` (High-performance Python API)
- **Database**: `MongoDB Atlas` (Scalable cloud storage for logs & users)
- **ML Engine**: `Scikit-learn` (Random Forest Classifier for URL prediction)
- **Rule Engine**: Custom Python Heuristics (Regex, Entropy, Brand Matching)

---

## 🚀 Key Modules & Features

### 1. 🌐 Advanced URL Defense Console (`Home.jsx`)
A dedicated tool for analyzing suspicious links.
- **Deep Heuristics**: Detects brand impersonation (e.g., `paypa1.com`, `goog1e.xyz`).
- **TLD Analysis**: Flags high-risk top-level domains (`.tk`, `.xyz`, `.club`).
- **Structure Analysis**: Checks for IP-based URLs, deep paths, and excessive hyphens.
- **Live Blocking**: Automatically displays a **Red Block Screen** if a URL is deemed dangerous (Risk > 70%).

### 2. 📧 Email Forensics Lab (`EmailAnalysis.jsx`)
A tool designed to detect social engineering and Business Email Compromise (BEC).
- **Fear & Urgency Detection**: Flags words like "Immediate action", "Account suspended".
- **Financial Scam Scanner**: Detects specific monetary requests ("Wire transfer", "Gift card").
- **Context Awareness**: Analyzes the tone and structure of the email body.

### 3. 📊 Admin Command Center (`Dashboard.jsx`)
A comprehensive dashboard for security administrators.
- **Role-Based Access**: Strict separation between Admin and User views.
- **Real-Time Telemetry**:
  - **Threat Distribution**: Pie charts showing Phishing vs. Safe ratios.
  - **Source Activity**: Bar charts tracking scan sources.
- **Live Incidents Feed**: Scrollable list of recent phishing attempts.
- **Blocked Asset Manager**: Dedicated view for blocked URLs and high-risk domains.

### 4. 📝 User Activity Log (`History.jsx`) **(NEW)**
- **Local Persistence**: Saves scan history locally so users can reference past results.
- **Filtering**: Sort history by URL scans or Email scans.
- **Evidence**: Shows the exact risk score and detection reason for every log entry.

### 5. 🏠 Premium Landing Page (`Landing.jsx`)
- **Modern Design**: Sticky glassmorphism navbar, feature grids, and trust indicators.
- **Information Architecture**: "How it works" flows, mission statements, and clear CTAs.

---

## �️ Installation & Setup Guide

### Prerequisites
- Node.js (v16+)
- Python (v3.9+)
- MongoDB Atlas Connection String

### 1. Backend Setup
```bash
# Navigate to project root
cd phishing-detector-main

# Install dependencies (ensure virtual env is active)
pip install -r requirements.txt

# Run the FastAPI Server
python -m uvicorn src.api_fastapi:app --reload --port 8080
```
> Server runs at: `http://localhost:8080`

### 2. Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run the Development Server
npm run dev
```
> App runs at: `http://localhost:5173`

---

## 🔐 Default Credentials

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@phishguard.com` | `admin123` | Full Dashboard, Analytics, Logs |
| **User** | *(Register New)* | *(Any)* | URL Scanner, Email Scanner, History |

---

## 🧠 Detection Logic Details (The "Brain")

The system uses a weighted scoring algorithm (0-100 Risk Score):

1.  **Whitelisting**: Checks against known safe domains (`google.com`, `amazon.com`) -> **Safe**.
2.  **Blacklisting**: Checks against recent PhishTank/OpenPhish feeds -> **Blocked**.
3.  **Heuristics**:
    *   `Suspicious TLD` (+40 risk)
    *   `IP Address Host` (+60 risk)
    *   `Brand Impersonation` (+50 risk)
    *   `High Entropy/Randomness` (+30 risk)
4.  **Verdict**:
    *   **0-29**: ✅ Safe
    *   **30-69**: ⚠️ Suspicious (Warning)
    *   **70-100**: ⛔ Phishing (Blocked)

---

## 📂 Project Structure

```
phishing-detector-main/
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── pages/            # Home, Dashboard, History, etc.
│   │   ├── components/       # Navbar, ResultCard, BlockingOverlay
│   │   ├── context/          # AuthContext (Role management)
│   │   └── services/         # API Connectors
├── src/                      # Python Backend
│   ├── api_fastapi.py        # Main Application Entry
│   ├── analysis_engine/      # Email & URL Logic
│   └── model/                # ML Models (.pkl)
└── requirements.txt          # Python Dependencies
```

---
*Developed for the Road2Tech Project 8 Capstone.*
