import re

class EmailRules:
    def __init__(self):
        self.urgency_keywords = [
            'urgent', 'immediate action', 'account suspended', 'asap', 
            'critical', 'final notice', 'suspended', 'blocked', 'expired',
            'unauthorized access', 'security alert', 'action required'
        ]
        self.sensitive_keywords = [
            'password', 'otp', 'pin', 'credit card', 'ssn', 'social security',
            'bank details', 'transaction', 'billing', 'verify identity',
            'cvv', 'card number', 'expiry date'
        ]
        self.generic_greetings = [
            'dear user', 'dear customer', 'dear valued member', 
            'hello user', 'dear account holder', 'customer support team'
        ]
        self.phishing_lures = [
            'lottery', 'prize', 'winner', 'claim now', 'free gift',
            'reward', 'million dollars', 'inheritance', 'bonus', 'cash prize'
        ]
        # New: Specific scam phrases often used to scare people
        self.scam_phrases = [
            'locked for security reasons', 'prevent permanent deletion', 
            'verify your full details', 'account will be deactivated',
            'confirm your account now', 'login to reset'
        ]

    def analyze(self, text):
        text_lower = text.lower()
        risk_score = 0
        reasons = []

        # 1. Urgency/threat keywords
        found_urgency = [w for w in self.urgency_keywords if w in text_lower]
        if found_urgency:
            risk_score += 25
            reasons.append("Contains frightening or urgent language intended to make you act without thinking.")

        # 2. Sensitive data requests
        found_sensitive = [w for w in self.sensitive_keywords if w in text_lower]
        if found_sensitive:
            risk_score += 35
            reasons.append("Email asks for sensitive private information like passwords or bank details.")

        # 3. Generic greetings
        found_greetings = [w for w in self.generic_greetings if w in text_lower]
        if found_greetings:
            risk_score += 15
            reasons.append("Uses a generic greeting. Real companies usually know your actual name.")

        # 4. Phishing lures (prizes)
        found_lures = [w for w in self.phishing_lures if w in text_lower]
        if found_lures:
            risk_score += 40
            reasons.append("Promises prizes, rewards, or unexpected money - a common sign of a scam.")

        # 5. Scam phrases
        found_phrases = [p for p in self.scam_phrases if p in text_lower]
        if found_phrases:
            risk_score += 30
            reasons.append("Uses phrases common in account-recovery or security-threat scams.")

        # 6. Link count balance
        links = re.findall(r'http[s]?://\S+', text)
        if len(links) >= 3:
            risk_score += 20
            reasons.append("Contains an unusually high number of links for a normal message.")

        # Cap score
        final_score = min(risk_score, 100)
        
        return final_score, list(set(reasons))
