import React from 'react';
import Items from './Items.jsx';
import Main from './Products/Main.js';




const ItemsHome = ({handleAddToCart}) => {
  return (
    <div>

  {Main.map((product, index) => (
        <Items
          key={index}
          heading={product.heading}
          obj={product.obj}
          handleAddToCart={handleAddToCart}
        />
      ))} 
    </div>
  )
}

export default ItemsHome;
