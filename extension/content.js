(async function () {
    const currentUrl = window.location.href;

    // Skip localhost and internal chrome pages
    if (currentUrl.includes('localhost') || currentUrl.startsWith('chrome://')) {
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/analyze-url", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                url: currentUrl
            })
        });

        if (response.ok) {
            const data = await response.json();

            // Logic: Block if prediction is Phishing OR risk_score >= 70
            if (data.prediction === "Phishing" || data.risk_score >= 70) {
                blockPage(data);
            }
        }
    } catch (error) {
        console.error("PhishGuard Error:", error);
    }

    function blockPage(data) {
        // Stop the page from loading further
        window.stop();

        // Premium Dark Warning Page
        document.documentElement.innerHTML = `
        <html>
            <head>
                <title>⚠️ Site Blocked | PhishGuard Pro</title>
                <style>
                    body {
                        background-color: #0f172a;
                        color: #f8fafc;
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        height: 100vh;
                        margin: 0;
                        overflow: hidden;
                    }
                    .container {
                        text-align: center;
                        max-width: 600px;
                        padding: 40px;
                        background: rgba(30, 41, 59, 0.7);
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(239, 68, 68, 0.3);
                        border-radius: 24px;
                        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    }
                    .icon {
                        background: rgba(239, 68, 68, 0.1);
                        color: #ef4444;
                        width: 80px;
                        height: 80px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 24px;
                        font-size: 48px;
                        font-weight: bold;
                    }
                    h1 {
                        font-size: 32px;
                        margin-bottom: 16px;
                        background: linear-gradient(to right, #f87171, #ef4444);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }
                    p {
                        color: #94a3b8;
                        line-height: 1.6;
                        margin-bottom: 24px;
                    }
                    .details {
                        background: rgba(15, 23, 42, 0.5);
                        padding: 16px;
                        border-radius: 12px;
                        text-align: left;
                        margin-bottom: 24px;
                    }
                    .reasons {
                        font-size: 14px;
                        color: #cbd5e1;
                        padding-left: 20px;
                    }
                    .btn {
                        background: #ef4444;
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 8px;
                        font-weight: bold;
                        cursor: pointer;
                        text-decoration: none;
                        display: inline-block;
                        transition: all 0.2s;
                    }
                    .btn:hover {
                        background: #dc2626;
                        transform: scale(1.05);
                    }
                    .risk {
                        display: inline-block;
                        padding: 4px 12px;
                        border-radius: 9999px;
                        font-size: 12px;
                        font-weight: bold;
                        background: #ef4444;
                        color: white;
                        margin-bottom: 8px;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="icon">⚠️</div>
                    <div class="risk">RISK SCORE: ${data.risk_score}/100</div>
                    <h1>Website Blocked</h1>
                    <p>PhishGuard Pro has detected that this website is a phishing threat and has blocked it to protect your information.</p>
                    
                    <div class="details">
                        <strong style="color: white; display: block; margin-bottom: 8px;">Analysis Report:</strong>
                        <ul class="reasons">
                            ${data.reasons.map(r => `<li>${r}</li>`).join('')}
                        </ul>
                    </div>

                    <button class="btn" onclick="window.history.back()">Go Back Successfully</button>
                </div>
            </body>
        </html>
        `;
    }
})();
