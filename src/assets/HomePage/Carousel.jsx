import React from 'react';
import medicine_pic from './images/medicine.jpg';
import home1_pic from './images/home1.jpg';
import home2_pic from './images/home2.jpg';


const size = {
     width : '600px',
     height: '400px', 
     objectFit: 'cover' 
}

const Carousel = () => {
    return(

        <div> 
            {/* id attribute is there to identify the carousel element. we may have more than 1 carousel , to identify it,we use this*/}
            {/*'data-bs-ride' attribute allows the carousel to switch slides automatically */}
            <div id="carouselExampleAutoplaying" className="carousel slide carousel-fade" data-bs-ride="carousel">
                <div className="carousel-inner">
                    {/* class 'active' should be given to any one of the slide. this makes carousel to be visible*/}
                    {/* 'data-bs-interval' defines the time for its presence */}
                    <div className="carousel-item active" data-bs-interval="1500">
                        <img src={medicine_pic} style={size} className="d-block w-100" alt="Medicine"/>
                        <div class="carousel-caption d-none d-md-block">
                            <h5 style={{color : 'black'}} ></h5>
                        </div>
                    </div>
                    <div className="carousel-item" data-bs-interval="1500">
                        <img src={home1_pic}  style={size} className="d-block w-100" alt="..."/>
                        <div class="carousel-caption d-none d-md-block">
                            <h5 style={{color : 'black'}}></h5>
                        </div>
                    </div>
                    <div className="carousel-item" data-bs-interval="1500">
                        <img src={home2_pic} style={size} className="d-block w-100" alt="..."/>
                        <div class="carousel-caption d-none d-md-block">
                            <h5 style={{color : 'black'}}></h5>
                        </div>
                    </div>
                </div>

                {/*we have 'data-bs-target' which is set mapped with ID of the carousel. these are the buttons for prev and next slides */}
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>

    )

};

export default Carousel;