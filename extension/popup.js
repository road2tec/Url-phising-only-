document.getElementById("checkBtn").addEventListener("click", async () => {
    let urlInput = document.getElementById("urlInput");
    let resultDiv = document.getElementById("result");
    let url = urlInput.value;

    // If empty, get current tab URL
    if (!url) {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        url = tab.url;
        urlInput.value = url;
    }

    // Show loading state
    resultDiv.innerText = "🔍 Analyzing...";
    resultDiv.style.color = "#94a3b8";

    try {
        let response = await fetch("http://localhost:8080/api/analyze-url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: url })
        });

        if (!response.ok) {
            throw new Error("API Connection Failed");
        }

        let data = await response.json();

        if (data.prediction === "Phishing") {
            resultDiv.innerHTML = `⚠️ <strong style="color: #ef4444">PHISHING DETECTED</strong><br>Score: ${data.risk_score}/100`;
            resultDiv.style.color = "#ef4444";
        } else {
            resultDiv.innerHTML = `✅ <strong style="color: #10b981">LEGITIMATE SITE</strong><br>Score: ${data.risk_score}/100`;
            resultDiv.style.color = "#10b981";
        }
    } catch (err) {
        resultDiv.innerHTML = `❌ <strong style="color: #ef4444">ERROR</strong><br>Server not responding on port 8080.`;
        resultDiv.style.color = "#ef4444";
    }
});
