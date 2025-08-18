import React from 'react';

const size1 = {
    width : '380px',
    height : '200px',
}

const CardCarousel = (props) => {
    return (
        <div style={{ ...size1, backgroundColor: props.color }}>
            <img src={props.src} alt = {props.alt} style={size1}/>
        </div>
    )
}

export default CardCarousel;