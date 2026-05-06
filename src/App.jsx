import { useState } from "react";
import "./App.scss";

function App() {
  const [showAssist, setShowAssist] = useState(false);

  return (
    <main className="page">
      <header className="top-bar">
        <div className="top-bar__inner">
          <span>About Rogers</span>
          <span>Business</span>
          <span>Rogers Bank</span>
          <span className="top-bar__right">Find a store</span>
        </div>
      </header>

      <nav className="main-nav">
        <div className="main-nav__inner">
          <div className="logo">ROGERS</div>
          <span>Mobile</span>
          <span>Internet</span>
          <span>TV & Streaming</span>
          <span>Home Security</span>
          <span>Deals</span>
          <span>Support</span>
          <input placeholder="Search" />
        </div>
      </nav>

      <section className="checkout">
        <h1>Checkout</h1>

        <div className="checkout__layout">
          <div className="checkout__left">
            <div className="card">
              <h2>Delivery Method</h2>

              <p className="address">
                📍 #123 Main st. Toronto, ON
                <a href="#"> Change address</a>
              </p>

              <div className="delivery-option selected">
                <div className="selected-bar">✓ SELECTED</div>
                <h3>
                  Standard delivery - FREE <span>Available</span>
                </h3>
                <p>🚚 2-5 days</p>
              </div>

              <div className="delivery-option disabled">
                <h3>
                  In-store pickup - FREE <span>Not available near you</span>
                </h3>
                <p>
                  Update your address to check availability on other stores.
                </p>
              </div>

              <div className="order-details">
                <h3>Your order details</h3>
                <p>
                  <strong>Shipping address:</strong> Toronto, ON
                </p>
                <p>
                  Return your device within 15 days, worry-free.
                  <a href="#"> Check out how.</a>
                </p>

                <div className="product">
                  <div className="product__image"></div>
                  <p>iPad Air 11-in. (M4) 128GB Space Grey</p>
                </div>
              </div>

              <div className="technical-error">
                <div>
                  <h3>Technical Error Issue</h3>
                  <p>
                    <strong>Error Code:</strong> <span>ORD-409</span>
                  </p>
                  <p>
                    Checkout cannot continue due to a possible pending order,
                    account restriction, or conflicting order state.
                  </p>
                </div>

                <button
                  className="agent-assist-icon"
                  onClick={() => setShowAssist(true)}
                  title="Open Agent Assist Error Tool"
                >
                  🛠️
                </button>
              </div>
            </div>
            <button className="continue-button">Continue</button>
          </div>

          <aside className="cart-summary">
            <h2>🛒 Cart summary</h2>

            <div className="summary-row">
              <span>
                Tablet plan NS
                <br />
                20 GB Data
              </span>
              <strong>$20.00/mo</strong>
            </div>

            <div className="summary-row">
              <span>Monthly financing payment</span>
              <strong>$41.63/mo</strong>
            </div>

            <div className="summary-row">
              <span>GST/HST</span>
              <strong>$7.02/mo</strong>
            </div>

            <div className="summary-total">
              <span>Total monthly fee after tax</span>
              <strong>
                $69<sup>65</sup>/mo
              </strong>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total one-time fee after tax</span>
              <strong>
                $0<sup>00</sup>
              </strong>
            </div>

            <div className="things">
              <h3>Things to know</h3>
              <p>✓ Activate instantly with the included eSIM</p>
              <p>Return Policy - Worry-free returns within 15 days.</p>
            </div>
          </aside>
        </div>
      </section>

      <button className="need-help">💬 Need Help?</button>

      {showAssist && (
        <div className="overlay">
          <section className="assist-modal">
            <button
              className="assist-modal__close"
              onClick={() => setShowAssist(false)}
            >
              ✕
            </button>

            <div className="assist-modal__header">
              <div className="assist-icon-large">🛠️</div>
              <div>
                <p className="assist-label">Agent Assist Error Tool</p>
                <h2>Technical Error Resolution</h2>
              </div>
            </div>

            <div className="summary-box">
              <p>
                <strong>Error Code:</strong> ORD-409
              </p>
              <p>
                <strong>Issue:</strong> Order Conflict Detected
              </p>
              <p>
                <strong>Severity:</strong> Medium
              </p>
              <p>
                <strong>Escalation Team:</strong> SST - Support Team
              </p>
            </div>

            <div className="content-box">
              <h3>Recommended Troubleshooting Steps</h3>
              <ol>
                <li>
                  Check if there is already a pending order on the account.
                </li>
                <li>Verify the account is active and eligible.</li>
                <li>Review delivery method and order details for conflicts.</li>
                <li>Refresh the checkout flow and retry submission.</li>
                <li>If unresolved, escalate to Order Support.</li>
              </ol>
            </div>

            <div className="onesource-box">
              <h3>Related OneSource Article</h3>
              <p>
                <strong>HOW 123</strong> — Order Conflict Resolution
              </p>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Open in OneSource
              </a>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
