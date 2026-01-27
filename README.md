# 🛡️ PhishGuard - URL Phishing Detection System

A modern, real-time URL phishing detection system built with **React** frontend and **FastAPI** backend.
---

## ✨ Features

- 🔍 **Real-time URL Analysis** - Instant phishing detection with risk scoring
- 📊 **Live Dashboard** - Track total scans, phishing detected, and safe URLs
- 🎯 **Risk Score (0-100)** - Visual progress bar showing threat level
- 📝 **Detailed Reasons** - Clear explanations for each detection
- 🌐 **Modern UI** - Glassmorphism design with smooth animations
- 📱 **Responsive** - Works on desktop and mobile devices

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Backend | Python, FastAPI, Uvicorn |
| Icons | Lucide React |
| Animations | Framer Motion |

---

## 📁 Project Structure

```
phishing-detector/
├── frontend/                 # React Frontend
├── src/                      # Python Backend
├── model/                    # ML Models (.pkl)
├── extension/                # Chrome Extension (V3)
└── README.md
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 20.19+ or 22.12+
- Python 3.8+

### Backend Setup
```bash
python -m uvicorn src.api_fastapi:app --reload --port 8080
```

### Frontend Setup
```bash
cd frontend && npm install && npm run dev
```

---

## 🔒 Advanced Features
- **Hybrid Intelligence**: Combines ML (Random Forest) with rule-based heuristics for accurate email and URL detection.
- **Automatic Blocking**: Chrome extension automatically blocks high-risk URLs (Score ≥ 70) and replaces the page with a warning.
- **Persistence**: All scans (URL, Email, and Blocked list) are stored in MongoDB Atlas.

---

## 🛣️ Roadmap
- [x] MongoDB Atlas Integration
- [x] Hybrid Email Phishing Detection
- [x] Chrome Extension (Manifest V3) with Auto-Blocking
- [ ] Multi-language Support
- [ ] Advanced AI Explainability (SHAP/LIME)

---
## 👤 Author
**road2tec**
GitHub: [@road2tec](https://github.com/road2tec)
