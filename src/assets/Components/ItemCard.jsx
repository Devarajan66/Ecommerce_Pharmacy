import React from 'react'
import './ItemCard.css'

const textProp = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  fontSize: '14px',
  fontWeight: '600',
  lineHeight: '20px',
  marginBottom : '40px',
  width : '100%',
};

const mrp = {
  color:' #71716e',
  textDecoration: 'line-through',
  fontWeight : '400',
  fontSize : '13px',
  marginTop : '4px'
}

const offer = {
  color: '#1e8e3e',
  marginLeft: '8px',
  fontWeight: 700,
  fontSize: '12px',
  lineHeight: '10px',
  marginTop : '5px'
};

const price ={
  fontSize : '18px',
  fontWeight : '700'
}


const ItemCard = ({ product, handleAddToCart }) => {
  const handleAdd = () => {
    handleAddToCart(product);
  };

  return (
    <div>
      <div className="card" style={{ width: '182px', height: '340px' }}>
        <img src={product.src} className="card-img-top" alt={product.alt} />
        <div style={{ marginTop: '15px' }}>
          <p style={textProp}>{product.title}</p>
          <div className='d-flex flex-row mb-3 gap-2 justify-content-start' style={{ height: '24px', width: '180px', margin: '0px' }}>
            <p style={price}>₹{product.price}</p>
            <p style={mrp}>{product.mrp}</p>
            <p style={offer}>{product.offer}</p>
          </div>
        </div>
        <button onClick={handleAdd} type="button" className="btn btn-outline-success" style={{ marginBottom: '5px' }}>
          ADD
        </button>
      </div>
    </div>
  );
};

export default ItemCard;

