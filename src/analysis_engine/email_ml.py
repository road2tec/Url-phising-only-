import pickle
import os

class EmailML:
    def __init__(self, model_path="model/phishing_detector.pkl"):
        self.model = None
        if os.path.exists(model_path):
            with open(model_path, "rb") as f:
                self.model = pickle.load(f)
        else:
            print(f"Warning: Model not found at {model_path}")

    def predict_probability(self, text):
        if self.model is None:
            return 0.0
        
        try:
            # Assuming the model is a scikit-learn Pipeline containing both TF-IDF and Classifier
            # or a classifier that expects pre-processed input.
            # Given the prompt, we'll try to predict directly.
            # If the model expects a list of strings:
            prob = self.model.predict_proba([text])[0][1] # Probability of class 1 (phishing)
            return float(prob)
        except Exception as e:
            print(f"ML Prediction Error: {e}")
            return 0.0
