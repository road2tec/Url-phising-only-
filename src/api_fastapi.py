from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import os
from urllib.parse import urlparse
from datetime import datetime
from pymongo import MongoClient
from src.analysis_engine import HybridEngine
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Initialize Hybrid Engine for Email
email_engine = HybridEngine()

# --- MongoDB Atlas Connection ---
MONGO_URI = "mongodb+srv://punamproject:punamproject%40123@road2tech.vajimqu.mongodb.net/?appName=road2tech"
try:
    client = MongoClient(MONGO_URI)
    db = client["phishing_detector"]
    scans_collection = db["scans"]
    email_scans_collection = db["email_scans"]
    blocked_urls_collection = db["blocked_urls"]
    users_collection = db["users"]
    
    # Create default Admin if not exists
    admin_user = users_collection.find_one({"role": "admin"})
    if not admin_user:
        hashed_pw = pwd_context.hash("admin123")
        users_collection.insert_one({
            "username": "admin",
            "email": "admin@phishguard.com",
            "password": hashed_pw,
            "role": "admin",
            "created_at": datetime.now()
        })
        print("✅ Default Admin created: admin / admin123")
    
    print("✅ Connected to MongoDB Atlas")
except Exception as e:
    print(f"❌ MongoDB connection failed: {e}")
    client = None
    db = None
    scans_collection = None
    email_scans_collection = None
    blocked_urls_collection = None
    users_collection = None


class PredictionRequest(BaseModel):
    url: str
    email_text: str = ""
    html: str = ""

class EmailAnalysisRequest(BaseModel):
    email_text: str

class UserRegister(BaseModel):
    username: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

# Load model
model_path = os.path.join(os.path.dirname(__file__), "..", "model", "phishing_detector.pkl")
if not os.path.exists(model_path):
    print(f"⚠️ Warning: Model file not found at {model_path}")
    model = None
else:
    with open(model_path, "rb") as f:
        model = pickle.load(f)


import re

def analyze_url_features(url):
    """
    Refined Phishing detection logic as per Senior Cybersecurity requirements.
    Implements normalization, brand mimicry, TLD checks, and heuristics.
    """
    try:
        # 1. URL Normalization
        # Strip protocol
        norm_url = re.sub(r'^https?://', '', url.strip(), flags=re.IGNORECASE)
        # Separate domain from path
        parts = norm_url.split('/', 1)
        domain = parts[0]
        path = parts[1] if len(parts) > 1 else ""
        # Strip www. and convert to lowercase
        domain = re.sub(r'^www\.', '', domain, flags=re.IGNORECASE).lower()

        risk_score = 0
        reasons = []

        # --- New: Fundamental Validation ---
        # 1. Missing Dot (Crucial for road2tech_in case)
        if '.' not in domain:
            risk_score += 85
            reasons.append("Invalid URL structure (Missing TLD separator '.')")
        
        # 2. Underscore in domain (Standard DNS doesn't allow _ in hostnames)
        if '_' in domain:
            risk_score += 40
            reasons.append("Suspicious characters detected in domain ('_')")

        # 3. Gibberish/Entropy Check (Re-introducing for fake-looking names)
        import math
        def get_entropy(text):
            if not text or len(text) < 5: return 0
            entropy = 0
            for x in set(text):
                p_x = text.count(x)/len(text)
                entropy += - p_x * math.log(p_x, 2)
            return entropy

        # Check entropy of the main part of domain
        parts_dot = domain.split('.')
        main_part = parts_dot[0] if parts_dot else domain
        
        if get_entropy(main_part) > 3.8 and len(main_part) > 10:
            risk_score += 30
            reasons.append("Website name looks randomly generated (Gibberish)")

        # --- Existing Senior Security Logic ---
        # 2. Strong Brand Mimic Detection
        brand_impersonation_patterns = [
            r"paypa[1l|i]", r"g[0o]{2}gle", r"amaz[0o]n", 
            r"faceb[0o]{2}k", r"micr[0o]s[0o]ft", r"netfl[1i|l]x", 
            r"app[1l|i]e", r"binanc[e3]", r"c[0o]inbase", r"r[0o]ad2tech"
        ]
        
        is_mimic = False
        for pattern in brand_impersonation_patterns:
            if re.search(pattern, domain):
                legit_brands = ['paypal.com', 'google.com', 'amazon.com', 'facebook.com', 'microsoft.com', 'netflix.com', 'apple.com', 'binance.com', 'coinbase.com', 'road2tech.in']
                if not any(domain == lb or domain.endswith('.' + lb) for lb in legit_brands):
                    is_mimic = True
                    break
        
        if is_mimic:
            risk_score += 50
            reasons.append("Brand impersonation detected (suspicious character substitution)")

        # 3. Suspicious TLD Detection
        suspicious_tlds = ['.tk', '.ml', '.ga', '.cf', '.xyz', '.top', '.click', '.info', '.biz']
        for tld in suspicious_tlds:
            if domain.endswith(tld):
                risk_score += 40
                reasons.append(f"Suspicious top-level domain detected ({tld})")
                break

        # 4. Hyphen & Length Heuristics
        if domain.count('-') >= 2:
            risk_score += 25
            reasons.append("Multiple hyphens detected in domain (potential phishing pattern)")
            
        if len(domain) > 35:
            risk_score += 15
            reasons.append("Unusually long domain name")

        # 5. IP Address Detection (IPv4)
        ip_pattern = r"^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$"
        if re.match(ip_pattern, domain):
            risk_score += 60
            reasons.append("IP-based URL detected (often used to hide real identity)")

        # 6. Debug Logging
        print("-" * 30)
        print(f"[DEBUG] Analyzing: {url}")
        print(f"[DEBUG] Normalized Domain: {domain}")
        print(f"[DEBUG] Final Risk Score: {risk_score}")
        print(f"[DEBUG] Triggered Reasons: {reasons}")
        print("-" * 30)

        # Cap score
        risk_score = min(risk_score, 100)
        
        return risk_score, reasons


    except Exception as e:
        print(f"Error in url analysis: {e}")
        return 0, ["Unable to scan this link right now."]



@app.get("/")
def root():
    return {"status": "Phishing Detection API Running"}

@app.post("/api/auth/register")
def register(user: UserRegister):
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user.password)
    new_user = {
        "username": user.username,
        "email": user.email,
        "password": hashed_password,
        "role": "user",
        "created_at": datetime.now()
    }
    users_collection.insert_one(new_user)
    return {"message": "User registered successfully"}

@app.post("/api/auth/login")
def login(user: UserLogin):
    db_user = users_collection.find_one({"email": user.email})
    if not db_user or not pwd_context.verify(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    return {
        "message": "Login successful",
        "user": {
            "username": db_user["username"],
            "email": db_user["email"],
            "role": db_user["role"]
        }
    }

@app.post("/api/analyze-url")
def analyze_url(data: PredictionRequest):
    risk_score, reasons = analyze_url_features(data.url)
    
    # Determine prediction (threshold: 30)
    is_phishing = risk_score >= 30
    prediction = "Phishing" if is_phishing else "Legitimate"
    
    if is_phishing and not reasons:
        reasons.append("Unknown suspicious pattern detected")
    if not is_phishing and not reasons:
        reasons.append("No obvious threats found")
    
    # Save to General Scans MongoDB
    if scans_collection is not None:
        try:
            scan_doc = {
                "url": data.url,
                "prediction": prediction,
                "risk_score": risk_score,
                "reasons": reasons,
                "timestamp": datetime.now(),
                "date": datetime.now().strftime("%Y-%m-%d"),
                "time": datetime.now().strftime("%H:%M:%S")
            }
            scans_collection.insert_one(scan_doc)
        except Exception as e:
            print(f"Error saving to scans: {e}")

    # Automatic Blocking Logic (score >= 70)
    is_blocked = risk_score >= 70
    if is_blocked and blocked_urls_collection is not None:
        try:
            # Check if already blocked to avoid duplicates
            if not blocked_urls_collection.find_one({"url": data.url}):
                block_doc = {
                    "url": data.url,
                    "risk_score": risk_score,
                    "blocked": True,
                    "timestamp": datetime.now()
                }
                blocked_urls_collection.insert_one(block_doc)
        except Exception as e:
            print(f"Error saving to blocked_urls: {e}")

    return {
        "url": data.url,
        "prediction": prediction,
        "risk_score": risk_score,
        "reasons": reasons,
        "is_blocked": is_blocked
    }

@app.post("/api/analyze-email")
def analyze_email(data: EmailAnalysisRequest):
    """
    Hybrid Email Phishing Detection Endpoint
    """
    try:
        result = email_engine.analyze_email(data.email_text)
        
        # Save results to MongoDB
        if email_scans_collection is not None:
            try:
                email_scan_doc = {
                    "email_text_preview": data.email_text[:100] + "...",
                    "prediction": result["prediction"],
                    "risk_score": result["risk_score"],
                    "reasons": result["reasons"],
                    "timestamp": datetime.now()
                }
                email_scans_collection.insert_one(email_scan_doc)
            except Exception as e:
                print(f"Error saving email scan to MongoDB: {e}")
                
        return result
    except Exception as e:
        print(f"Error in email analysis: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error during Email Analysis")

@app.get("/api/dashboard")
def get_dashboard_stats():
    if scans_collection is None:
        return {
            "url_stats": {
                "total_scans": 0,
                "phishing_detected": 0,
                "safe_detected": 0,
                "blocked_count": 0,
                "recent_scans": []
            },
            "email_stats": {
                "total_scans": 0,
                "phishing_detected": 0,
                "safe_detected": 0,
                "recent_scans": []
            }
        }
    
    try:
        # --- URL Stats ---
        total_scans = scans_collection.count_documents({})
        phishing_detected = scans_collection.count_documents({"prediction": "Phishing"})
        safe_detected = scans_collection.count_documents({"prediction": "Legitimate"})
        blocked_count = blocked_urls_collection.count_documents({}) if blocked_urls_collection is not None else 0
        
        recent_scans_cursor = scans_collection.find().sort("timestamp", -1).limit(10)
        recent_scans = []
        for scan in recent_scans_cursor:
            recent_scans.append({
                "url": scan["url"],
                "result": scan["prediction"],
                "risk_score": scan["risk_score"],
                "time": scan["time"]
            })
            
        # --- Email Stats ---
        email_total = email_scans_collection.count_documents({})
        email_phishing = email_scans_collection.count_documents({"prediction": "Phishing"})
        email_safe = email_scans_collection.count_documents({"prediction": "Legitimate"})
        
        recent_emails_cursor = email_scans_collection.find().sort("timestamp", -1).limit(10)
        recent_emails = []
        for scan in recent_emails_cursor:
            recent_emails.append({
                "preview": scan.get("email_text_preview", "No preview"),
                "result": scan["prediction"],
                "risk_score": scan["risk_score"],
                "time": scan["timestamp"].strftime("%H:%M:%S") if isinstance(scan.get("timestamp"), datetime) else "N/A"
            })
        
        # --- Blocked Stats ---
        recent_blocked = []
        if blocked_urls_collection is not None:
            blocked_cursor = blocked_urls_collection.find().sort("timestamp", -1).limit(10)
            for b in blocked_cursor:
                recent_blocked.append({
                    "url": b["url"],
                    "risk_score": b.get("risk_score", 100),
                    "time": b["timestamp"].strftime("%H:%M:%S") if isinstance(b.get("timestamp"), datetime) else "N/A"
                })
        
        return {
            "url_stats": {
                "total_scans": total_scans,
                "phishing_detected": phishing_detected,
                "safe_detected": safe_detected,
                "blocked_count": blocked_count,
                "recent_scans": recent_scans,
                "recent_blocked": recent_blocked
            },
            "email_stats": {
                "total_scans": email_total,
                "phishing_detected": email_phishing,
                "safe_detected": email_safe,
                "recent_scans": recent_emails
            }
        }

    except Exception as e:
        print(f"Error fetching dashboard stats: {e}")
        return {
            "url_stats": {"total_scans": 0, "phishing_detected": 0, "safe_detected": 0, "blocked_count": 0, "recent_scans": []},
            "email_stats": {"total_scans": 0, "phishing_detected": 0, "safe_detected": 0, "recent_scans": []}
        }

# Keep old endpoint for compatibility if needed
@app.post("/predict")
def predict_legacy(data: PredictionRequest):
    return analyze_url(data)
