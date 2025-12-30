import React, { useState } from 'react';
import { useCart } from './CartContext';

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [orderStatus, setOrderStatus] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [paymentType, setPaymentType] = useState('cod');
  const [user, setUser] = useState({ name: '', email: '', address: '' });
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' });

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', '').replace(',', ''));
    return sum + price * item.quantity;
  }, 0);

  const handleSubmitOrder = async () => {
    if (cart.length === 0) return;
    setOrderStatus(null);
    setShowModal(true);
    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'
    const payload = {
      items: cart,
      total,
      paymentType,
      user,
      card: paymentType === 'card' ? { ...card, numberMasked: card.number.replace(/\d(?=\d{4})/g, '*') } : undefined,
    };
    try {
      const response = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setOrderStatus('Your order is submitted');
        clearCart();
      } else {
        localStorage.setItem('pending-order', JSON.stringify(payload))
        setOrderStatus('Server unavailable. Saved locally as pending order.');
      }
    } catch (_e) {
      console.error(_e)
      localStorage.setItem('pending-order', JSON.stringify(payload))
      setOrderStatus('Error connecting. Saved locally as pending order.');
    }
  };

  return (
    <div className="page-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.model} className="cart-img" />
                <div className="cart-details">
                  <h3>{item.model}</h3>
                  <p>{item.brand}</p>
                  <p>Quantity: {item.quantity}</p>
                  <span className="price">{item.price}</span>
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
          </div>
          <div className="page-container">
            <h3>Checkout</h3>
            <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '560px' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className={`btn ${paymentType === 'cod' ? '' : ''}`} onClick={() => setPaymentType('cod')}>Cash on Delivery</button>
                <button className={`btn ${paymentType === 'card' ? '' : ''}`} onClick={() => setPaymentType('card')}>Online Payment</button>
              </div>
              <input
                type="text"
                placeholder="Full Name"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className="checkout-input"
              />
              <input
                type="email"
                placeholder="Email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="checkout-input"
              />
              <input
                type="text"
                placeholder="Address"
                value={user.address}
                onChange={(e) => setUser({ ...user, address: e.target.value })}
                className="checkout-input"
              />
              {paymentType === 'card' && (
                <>
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: e.target.value })}
                    className="checkout-input"
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                      className="checkout-input"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      value={card.cvc}
                      onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                      className="checkout-input"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="cart-summary">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button className="btn btn-submit" onClick={handleSubmitOrder}>Submit Order</button>
          </div>
        </>
      )}
      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{orderStatus || 'Submitting...'}</h3>
            <button className="btn" onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
