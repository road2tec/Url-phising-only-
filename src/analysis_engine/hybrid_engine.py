from .email_rules import EmailRules
from .email_ml import EmailML

class HybridEngine:
    def __init__(self):
        self.rules = EmailRules()
        self.ml = EmailML()

    def analyze_email(self, text):
        reasons = []
        
        # 1. ML Analysis (Primary)
        ml_prob = self.ml.predict_probability(text)
        ml_score = int(ml_prob * 100)
        
        # 2. Rule-Based Analysis (Fallback/Supporting)
        rule_score, rule_reasons = self.rules.analyze(text)
        
        final_score = 0
        prediction = "Legitimate"
        
        # Hybrid Logic: ML-first approach
        if ml_prob >= 0.5:
            prediction = "Phishing"
            final_score = ml_score
            reasons.append(f"ML Model detected phishing (Confidence: {ml_score}%)")
            # Even if ML detects it, we add rule reasons for better explainability
            reasons.extend(rule_reasons)
        else:
            # Fallback to rules if ML is not certain
            final_score = rule_score
            reasons.extend(rule_reasons)
            
            if final_score >= 50:
                prediction = "Phishing"
            else:
                prediction = "Legitimate"
                if not reasons:
                    reasons.append("Everything looks normal. No obvious scam patterns or suspicious requests were found in this text.")

        return {
            "prediction": prediction,
            "risk_score": final_score,
            "reasons": list(set(reasons)) # Unique reasons
        }
