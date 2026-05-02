import React, { useState } from 'react';
import "./style.css";

export const CardSection = () => {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [spamPercent, setSpamPercent] = useState(0);
  const [hamPercent, setHamPercent] = useState(0);
  const [loading, setLoading] = useState(false);

  const checkSpam = async () => {
    if (!message.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      setResult(data.result);
      setSpamPercent(data.spam_percent);
      setHamPercent(data.ham_percent);

    } catch (error) {
      setResult("Error connecting backend");
    }

    setLoading(false);
  };

  const Loader = () => (
    <div className="spinner"></div>
  );

  return (
    <div className='card-wrapper'>
      <main className="main-container">

        {/* INPUT CARD */}
        <section className="glass-card main-card">
          <h2 className="card-title mb-4">
            ENTER MESSAGE FOR SPAM ANALYSIS
          </h2>

          <div className="input-group">
            <textarea
              placeholder="Type or paste your message here for analysis..."
              className="rounded-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            className="predict-btn"
            onClick={checkSpam}
            disabled={loading}
          >
            {loading ? (
              <div className="btn-loader">
                <Loader />
                Checking...
              </div>
            ) : (
              "Check Spam"
            )}
          </button>
        </section>

        {/* RESULT CARD */}
        <section className="glass-card result-card">

          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-label">SPAM</span>
              <h3 className="stat-value spam-text">
                {spamPercent}%
              </h3>
            </div>

            <div className="stat-item">
              <span className="stat-label">NOT SPAM</span>
              <h3 className="stat-value safe-text">
                {hamPercent}%
              </h3>
            </div>
          </div>

          <div className="result-details">
            <span className="detail-label">AI Analysis Result</span>

            <p className="detail-text">
              {result || "Enter a message and click Check Spam"}
            </p>
          </div>

        </section>

      </main>
    </div>
  );
};