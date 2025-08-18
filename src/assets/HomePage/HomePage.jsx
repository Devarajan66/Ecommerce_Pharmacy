import React , {useState} from 'react';
//import {useEffect} from 'react';
import NavBar from './NavBar.jsx';
import Carousel from './Carousel.jsx'
import HomePageCards from './HomePageCards.jsx';
import CardCarousel from './CardCarousel.jsx';
import './HomePage.css';
import { useEffect } from 'react';


import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AdvSlider from './AdvSlider.jsx';

import Faq from './Faq.jsx';

import ItemCardCarousel from '../Components/ItemCardCarousel.jsx';
import Products_HP_1 from './Products/Products_HP_1.js';
import Products_HP_2 from './Products/Products_HP_2.js';
import Products_HP_3 from './Products/Products_HP_3.js';

import Items from './Items.jsx';
import ItemsHome from './ItemsHome.jsx';
import HomepageAdv from './HomepageAdv.jsx';
import MainAdv from './MainAdv.js';
import HPAdv from './HPAdv.jsx';
import AdvHome from './AdvHome.js';
import Wellness_pic from './images/Wellness.jpg'
import logo from './images/logo.jpg'
import Footer from '../Footer/Footer.jsx';
import Cart from './Cart.jsx';
import TermsAndConditions from '../TermsAndConditions/TermsAndConditions.jsx';


const title1 = {
    textAlign : 'left',
    margin: '20px',
    marginBottom : '30px',
    fontWeight : '800'

}


const HomePage=()=>{
    const [switchText, setSwitchText] = useState(false);
    const [cart,setCart]=useState([]);
    const [show,setShow] = useState(true);


    useEffect(() => {
        const timeout = setTimeout(() => {
            setSwitchText(prev => !prev);
        }, 3000);

        return () => clearTimeout(timeout);
    }, [switchText]);


    const handleAddToCart = (item)=>{
        console.log(item);
        console.log("Current cart IDs:", cart.map(p => p.id));
            let isPresent = false;
            
            cart.forEach((product)=>{
                if(item.id === product.id){
                    isPresent = true;
                }
            })

            if(isPresent){
                console.log('Already present');
                return;
            }else{
                console.log('added');
            }

            setCart([...cart , item]);
    }


    const handleChange = (item, d) => {
        const updatedCart = cart.map(cartItem => {
            if (cartItem.id === item.id) {
                const newAmount = cartItem.amount + d;
                return {
                    ...cartItem,
                    amount: newAmount > 0 ? newAmount : 1
                };
            }
            return cartItem;
        });
        setCart(updatedCart);
    };
    

    
        
    
    
    return(


        
        <div className='container1'>
          
          <div className='navbar1'>
                <NavBar setShow = {setShow}/>
          </div>

          {show ? (<div>

<div className='front'>
<div className='heading'>
    <h1 className='concert-one-regular'>INDIA’S LARGEST HEALTHCARE PLATFORM</h1>
</div>
<div className='caro'>
    <Carousel/>
</div>
<div className='intro'>
    {switchText===true ? (<h3 style={{height : '150px'}}>Welcome to Pharmula — India’s Trusted Online Pharmacy.</h3>) : (<img src={logo} alt='LOGO' style={{height : '150px' , width : '200px'}}/>) }
    <p>At Pharmula, we believe healthcare should be simple, accessible, and affordable for everyone. Whether you need prescription medicines, wellness products, or healthcare essentials, we bring everything you need right to your doorstep — quickly, safely, and reliably. With a wide range of genuine medicines, expert support, and easy online ordering, Pharmula is your one-stop destination for better health. From metro cities to remote towns, we’re committed to delivering care across India. Discover the smarter, safer way to shop for your health — only at Pharmula.</p>
</div>
</div>



<div>
<HomePageCards />
</div>

<div >

<HPAdv/>
</div>


<div >
<ItemsHome handleAddToCart={handleAddToCart}/>

</div>

<div>
<HomepageAdv title='Shop by Brands' file={AdvHome}/>
</div>

<div >
<ItemsHome handleAddToCart={handleAddToCart}/>

</div>

<div>
<HomepageAdv title='Shop by Brands' file={AdvHome}/>
</div>

<br></br>
<br></br>
<br></br>

<div style={{width : '100%',borderRadius:'14px',height : '100px'}}>
<img src={Wellness_pic} alt='wellness'/>
</div>
<br></br>
<br></br>
<br></br>



<div style={{marginTop : '50px' , marginLeft : '20px'}}>
<Faq/>
</div>



<div>
<Footer/>
</div>


         </div> 
        
        ) : <Cart cart={cart} setCart={setCart} handleChange={handleChange}/>}


            

            
        </div>
    );
};

export default HomePage;