# 🛡️ PhishGuard Pro - Advanced Phishing Detection System

PhishGuard Pro is a modern, AI-powered cybersecurity solution designed to protect users from phishing attacks via malicious URLs and emails. It features a clean, professional React dashboard and a robust FastAPI backend.

## 🚀 Features

- **Advanced URL Scanner**: Detects brand impersonation (e.g., `paypa1`), suspicious TLDs (`.tk`, `.xyz`), and random/fake domain patterns using regex and entropy checks.
- **AI Email Auditor**: Analyzes email content for frightening language, sensitive data requests (passwords/bank details), and generic scam patterns.
- **Admin Security Overview**: A dedicated dashboard for administrators to monitor real-time network scans, threat levels, and blocked interaction stats.
- **Premium UI/UX**: Built with a "subtle" light-mode aesthetic using Tailwind CSS and Framer Motion for smooth, professional interactions.
- **MongoDB Integration**: Stores scan history, threat intel, and user accounts securely.

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React, Framer Motion.
- **Backend**: Python, FastAPI, MongoDB Atlas.
- **Analysis Engine**: Regular Expressions (Regex), Heuristic Rules, Hybrid Risk Scoring.

## 📦 Installation & Setup

### 1. Backend Setup
```bash
cd phishing-detector-main/src
pip install -r ../requirements.txt
python -m uvicorn api_fastapi:app --reload --port 8080
```

### 2. Frontend Setup
```bash
cd phishing-detector-main/frontend
npm install
npm run dev
```

## 🔐 Credentials
- **Admin Email**: `admin@phishguard.com`
- **Password**: `admin123`
*(Admins have exclusive access to the Security Dashboard, while Users handle link scanning).*

## 🛡️ Detection Logic (Senior Cybersecurity Standards)
- **Brand Mimicry**: Detects character swaps like `0` for `o`, `1` for `l`.
- **TLD Risk**: Flags `.tk`, `.ml`, `.ga`, `.xyz`.
- **Threshold**: Any link with a risk score ≥ 30 is classified as **Phishing**.

---
*Created for the Road2Tech Project 8.*
