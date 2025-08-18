import React from 'react';
import ItemCardCarousel from '../Components/ItemCardCarousel';


const title1 = {
    textAlign : 'left',
    margin: '20px',
    marginBottom : '30px',
    fontWeight : '800'

}

const Items = (props) => {
  return (
    <div>
      
      <div style={{width : '100%', marginTop : '50px' }}>
                <h2 style={title1}>{props.heading}</h2>
                <ItemCardCarousel products = {props.obj} handleAddToCart = {props.handleAddToCart} />
            </div>

    </div>
  )
}

export default Items;


