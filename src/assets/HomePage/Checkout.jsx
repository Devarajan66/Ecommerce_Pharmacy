import React from 'react';
import './Checkout.css';

const Checkout = () => {
  return (
    <div className="checkout-container">
      <div className="checkout-left">
        <h2>Checkout</h2>
        <form className="checkout-form">
          <h3>Billing Information</h3>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="text" placeholder="Phone Number" required />
          <input type="text" placeholder="Address" required />
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="State" required />
          <input type="text" placeholder="Postal Code" required />

          <h3>Payment Details</h3>
          <input type="text" placeholder="Cardholder Name" required />
          <input type="text" placeholder="Card Number" required />
          <div className="flex-row">
            <input type="text" placeholder="MM/YY" required />
            <input type="text" placeholder="CVV" required />
          </div>

          <button type="submit" className="place-order-btn">Place Order</button>
        </form>
      </div>

      <div className="checkout-right">
        <h3>Order Summary</h3>
        <div className="summary-item">
          <p>Medicine A x 2</p>
          <span>Rs 400</span>
        </div>
        <div className="summary-item">
          <p>Medicine B x 1</p>
          <span>Rs 250</span>
        </div>
        <hr />
        <div className="summary-total">
          <p>Total</p>
          <span>Rs 650</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
