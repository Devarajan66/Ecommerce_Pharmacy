import React,{useEffect, useState} from 'react';
import './Cart.css';
import Footer from '../Footer/Footer.jsx';

const Cart = ({cart ,setCart ,handleChange}) => {
  const [price,setPrice]=useState(0);

    const handlePrice=()=>{
        let ans=0;
        cart.map((item)=>(
            ans+= item.amount * item.price
        ))
        setPrice(ans);
    }

    const handleRemove = (id) =>{
        const arr=cart.filter((item)=>item.id !== id);
        setCart(arr);
    }

    

   

    useEffect(()=>{
        handlePrice();
    })


    return (
        <div>
        <article className="cart-container">
      <div className="cart-left">
        <h2 className="cart-title">
          BAG ITEMS: {cart.reduce((total, item) => total + item.amount, 0)}
        </h2>

        <div className="top1">
          <p>Item</p>
          <p>Quantity</p>
          <p style={{textAlign : 'left'}}>Price</p>
        </div>

        {cart.map((item) => (
          <div className="cart_box" key={item.id}>
            <div className="cart_img">
              <img src={item.src} alt={item.title} />
              <p>{item.title}</p>
            </div>

            <div className="quantity">
              <button onClick={() => handleChange(item, +1)}>+</button>
              <span>{item.amount}</span>
              <button onClick={() => handleChange(item, -1)}>-</button>
            </div>

            <div className="price-remove">
              <p>₹{item.price}</p>
              <button className="remove-btn" onClick={() => handleRemove(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="outersummary">
        <h3>Summary</h3>
        <div className="summary">
          <div className="summary1">
            <div className="summary2">
              <p>Subtotal</p>
              <p>Shipping</p>
              <p>Estimated Tax</p>
              <p style={{ fontWeight: '700' }}>Total</p>
            </div>
            <div className="summary3">
              <p>₹{price}</p>
              <p>Nan</p>
              <p>₹0</p>
              <p style={{ fontWeight: '900' }}>₹{price}</p>
            </div>
          </div>

          <button className="checkout-btn" onClick={()=>{alert("Successfully bought")}}>Check Out</button>
          <button className="paypal-btn">PayPal</button>
        </div>
      </div>

      
    </article>
    <Footer/>
    </div>
      
  )
}

export default Cart;
