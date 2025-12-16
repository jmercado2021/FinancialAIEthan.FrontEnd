import React, { useState, useEffect } from "react";
import robotImage from "../assets/robot.png";
import "./Dashboard.css";

const Dashboard = ({ companies, fetchCompanies, goBack, bgColor }) => {
  const [loading, setLoading] = useState(false);

  const handleReload = async () => {
    if (!fetchCompanies) return;
    setLoading(true);
    try {
      await fetchCompanies();
    } catch (err) {
      console.error("Error reloading companies:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (companies && companies.length > 0) {
      setLoading(false);
    }
  }, [companies]);

  const isDarkMode = bgColor === "#1e1e1e";
  const textColor = isDarkMode ? "#fff" : "#000";
  const cardBgColor = isDarkMode ? "#2c2c2c" : "#fff";

  return (
    <div className="dashboard-wrapper" style={{ backgroundColor: bgColor }}>
      {/* Botones Reload y Menu */}
      <div className="menu-container">
        <button className="reload-button" onClick={handleReload}>
          Reload
        </button>
        <button className="menu-button" onClick={goBack}>
          Menu
        </button>
      </div>

      <div className="dashboard-container">
        {/* Robot a la izquierda */}
        <div className="robot-section">
          <img src={robotImage} alt="Robot" className="robot-image" />
          <p style={{ color: textColor, fontWeight: "bold", marginTop: "10px" }}>
            STOCK EXCHANGE
          </p>

          {loading && (
            <div className="loading-container">
              <span>🤖 Thinking...</span>
              <div className="dots">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
        </div>

        {/* Tarjetas */}
        <div className="cards-container">
          {!loading &&
            companies.map((c, idx) => (
              <div
                key={idx}
                className="card"
                style={{ color: textColor, backgroundColor: cardBgColor }}
              >
                <h3>{c.name}</h3>
                <p>
                  <strong>Ticker:</strong> {c.ticker}
                </p>
                <p>
                  <strong>Valuation:</strong> {c.valuation.toLocaleString()}
                </p>
                <p>
                  <strong>Revenue:</strong> {c.revenue.toLocaleString()}
                </p>
                <p>
                  <strong>Profit:</strong> {c.profit.toLocaleString()}
                </p>
                <p>
                  <strong>Annual Range:</strong> {c.AnnualRange.toLocaleString()}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
