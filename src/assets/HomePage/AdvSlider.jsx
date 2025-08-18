import React from 'react';
import adv1 from './images/advertise/phot1.jpg'
import adv2 from './images/advertise/phot2.jpg'
import adv3 from './images/advertise/phot3.jpg'
import adv4 from './images/advertise/phot4.jpg'
import adv5 from './images/advertise/phot5.jpg'
import Slider from "react-slick";
import CardCarousel from './CardCarousel.jsx';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";




function createAdvCard(adv){
    return (
        <CardCarousel
        src = {adv.src}
        />
    )

}

const AdvSlider = ({advertisements}) =>{

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        speed: 1000,
        autoplaySpeed: 3000,
        cssEase: "linear",
        arrows:false
      };

    return(
        <div >
            
                <Slider {...settings}>
                    {advertisements.map(createAdvCard)}
                </Slider>
            </div>
    );
}

export default AdvSlider;