import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ItemCard from '../Components/ItemCard.jsx';
import './ItemCardCarousel.css'

/*function createItemCard(Product){
    return (
        <ItemCard 
        src={Product.src}
        alt={Product.alt}
        title={Product.title}
        price = {Product.price}
        mrp = {Product.mrp}
        offer = {Product.offer}
        handleAddToCart={handleAddToCart}
        />
    )

}*/

const ItemCardCarousel = ({products,handleAddToCart}) => { //Passing Products as prop

    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        autoplay: true,
        autoplaySpeed: 2000,    // moves every 2 seconds
        speed: 500,
        slidesToScroll: 1,
        arrows : true
      };

  return (
    <div className='slider-container'>

    <Slider {...settings}>

    {products.map((product, index) => (
        <ItemCard
        key={index}
        product={product}
        handleAddToCart={handleAddToCart}
      />
      
      ))}
      
        </Slider>


    </div>
  )
}

export default ItemCardCarousel;
