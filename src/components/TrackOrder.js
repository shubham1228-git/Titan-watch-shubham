import { useState } from "react";
import"./TrackOrder.css"
function Track() {
  const [showStatus, setShowStatus] = useState(false);

  return (
    <div className="track-page">
      <div className="track-box">
        <h2>Track Your Order</h2>
        <p>Enter your Order ID to check status</p>

        <input type="text" placeholder="Enter Order ID" />
        <input type="text" placeholder="Mobile Number / Email" />

        <button onClick={() => setShowStatus(true)}>
          Track Order
        </button>

        {showStatus && (
          <div className="track-result">
            <h3>Order #TN45872</h3>
            <p>Estimated Delivery: 24 April</p>

            <div className="status-step active">
              Ordered
            </div>
            <div className="status-step active">
              Packed
            </div>
            <div className="status-step active">
              Shipped
            </div>
            <div className="status-step">
              Out for Delivery
            </div>
            <div className="status-step">
              Delivered
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Track;