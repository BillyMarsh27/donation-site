import React, { useState } from 'react';

const BOOSTY_LINK = 'https://boosty.to/billymarsh27';

const amounts = [10, 25, 50, 100];

export default function App() {
  const [selected, setSelected] = useState(10);
  const [custom, setCustom] = useState('');

  function handleDonate() {
    window.open(BOOSTY_LINK, '_blank');
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          min-height: 100vh;
          background: linear-gradient(135deg, #fde8f0 0%, #f0e8fd 50%, #e8f0fd 100%);
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
          gap: 32px;
        }

        .card {
          background: white;
          border-radius: 24px;
          padding: 48px 40px;
          max-width: 480px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          box-shadow: 0 8px 40px rgba(200,100,180,0.12);
        }

        @media (max-width: 480px) {
          .card {
            padding: 32px 20px;
            border-radius: 20px;
          }
        }

        .heart-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #fde8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .title {
          font-family: 'Fraunces', serif;
          font-size: 28px;
          font-weight: 700;
          color: #1a1a2e;
          text-align: center;
          line-height: 1.3;
        }

        @media (max-width: 480px) {
          .title { font-size: 22px; }
        }

        .subtitle {
          font-size: 15px;
          color: #888;
          text-align: center;
          line-height: 1.6;
        }

        @media (max-width: 480px) {
          .subtitle { font-size: 14px; }
        }

        .amount-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          width: 100%;
        }

        .amount-btn {
          padding: 14px 0;
          border-radius: 12px;
          border: 2px solid #e0e0e0;
          background: white;
          color: #555;
          font-size: 16px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          flex: 1;
          min-width: 70px;
        }

        .amount-btn:hover {
          border-color: #e8458a;
          color: #e8458a;
        }

        .amount-btn.active {
          border: 2px solid #e8458a;
          color: #e8458a;
          background: #fff0f6;
        }

        .custom-label {
          align-self: flex-start;
          font-size: 13px;
          color: #888;
        }

        .input-wrapper {
          display: flex;
          align-items: center;
          background: #f7f7f7;
          border-radius: 12px;
          padding: 14px 16px;
          width: 100%;
          gap: 8px;
        }

        .dollar-sign {
          color: #888;
          font-size: 16px;
        }

        .custom-input {
          border: none;
          background: transparent;
          font-size: 16px;
          color: #333;
          outline: none;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
        }

        .donate-btn {
          width: 100%;
          padding: 18px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(90deg, #e8458a, #9b59b6);
          color: white;
          font-size: 17px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.3px;
          transition: opacity 0.2s, transform 0.1s;
        }

        .donate-btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .donate-btn:active {
          transform: translateY(0px);
        }

        @media (max-width: 480px) {
          .donate-btn { font-size: 15px; padding: 16px; }
        }

        .badges {
          display: flex;
          gap: 20px;
          color: #aaa;
          font-size: 13px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 480px;
          color: #aaa;
          font-size: 13px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .footer-links {
          display: flex;
          gap: 20px;
        }

        .footer-link {
          color: #aaa;
          text-decoration: none;
        }

        .footer-link:hover {
          color: #e8458a;
        }
      `}</style>

      <div className="page">
        <div className="card">

          {/* Heart icon */}
          <div className="heart-circle">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 21C12 21 3 13.5 3 7.5C3 5 5 3 7.5 3C9.5 3 11 4.5 12 6C13 4.5 14.5 3 16.5 3C19 3 21 5 21 7.5C21 13.5 12 21 12 21Z"
                fill="#e8458a" />
            </svg>
          </div>

          {/* Title */}
          <h1 className="title">Aww you came to donate me? how cute! &gt;.&lt;</h1>
          <p className="subtitle">
            dont worry cutie, just choose the amount of money or put it yourself 😏💝
          </p>

          {/* Amount buttons */}
          <div className="amount-row">
            {amounts.map(amount => (
              <button
                key={amount}
                onClick={() => { setSelected(amount); setCustom(''); }}
                className={`amount-btn ${selected === amount && !custom ? 'active' : ''}`}
              >
                ${amount}
              </button>
            ))}
          </div>

          {/* Custom amount */}
          <p className="custom-label">Or enter a custom amount</p>
          <div className="input-wrapper">
            <span className="dollar-sign">$</span>
            <input
              type="number"
              placeholder="0.00"
              value={custom}
              onChange={e => { setCustom(e.target.value); setSelected(null); }}
              className="custom-input"
            />
          </div>

          {/* Donate button */}
          <button onClick={handleDonate} className="donate-btn">
            Complete Donation &nbsp; →
          </button>

          {/* Trust badges */}
          <div className="badges">
            <span>🔒 Secure Payment</span>
            <span>✅ Powered by Boosty</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <span>© 2025 Made with 💝</span>
          <div className="footer-links">
            <a href={BOOSTY_LINK} className="footer-link" target="_blank" rel="noreferrer">Boosty Page</a>
            <a href="mailto:your@email.com" className="footer-link">Contact</a>
          </div>
        </footer>
      </div>
    </>
  );
}