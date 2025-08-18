import React from 'react';
import arrow from './arrow.png';
import './Footer.css'
import fb_icon from './fb_icon.png';
import ll_icon from './ll_icon.png';
import yt_icon from './yt_icon.png';
import twitter_icon from './twitter-icon.png';
import Region from './Region.js'
import mess_icon from './mess_icon.png';
import symbol from './symbol1.png'

function generateRegion(CountryObject){
   return( <option value={CountryObject.value} >{CountryObject.region}</option>)
}

const Footer = () => {
  return (
    <div className='container-xxl text-center box'>
        <h4 className='row' style={{margin : '40px 0px 30px 65px',textAlign : 'left'}}>Subscribe & Get 100rs OFF your first order</h4>
        
            
            <div className='row wrapper'>
                <input type='text' placeholder='Email'/>
                <button>
                    <img src={arrow} style={{height:'22px',width : '22px'}}/>
                </button>
            </div>
        

        <div className='row '>
            <div className='col-4 height1'>
                <h2 className='footerLogo'>Pharmula</h2>
            </div>


             <div className='col-2 gap-2'>
                <div className='d-flex flex-column gap-3 '>
                    <a href='/faqpage'>FAQs</a>
                    <a href=''>Shipping</a>
                    <a href=''>Returns</a>
                    <a href=''>Customer Service</a>
                </div>
                
            </div>


            <div className='col-2'>
                <div className='d-flex flex-column gap-3 second'>
                    <a href='/aboutus'>About us</a>
                    <a href=''>Privacy Policy</a>
                    <a href='/terms'>Terms and Conditions</a>
                    <a href=''>Catogories</a>
                </div>
                
            </div>



            <div className='col-4'>
                <div className='d-flex flex-column gap-2' >
                    <img src={symbol} alt='logo' className='symbol1'/>
                    <p style={{fontWeight:'200',fontSize : '12px'}}>Pharmula – Verified Medicines. Professional Standards</p>
                </div>   
            </div>
        </div>


        <div className='row'>
            <div className='col icon'>
                   <a href=''><img src={fb_icon} /></a>
                   <a href=''><img src={yt_icon} /></a>
                   <a href=''><img src={twitter_icon}/></a>
                   <a href=''><img src={ll_icon} /></a>
                   <a href=''><img src={mess_icon} /></a>
            </div>

        </div>

        <div className='row'>
            <div className='line1'></div>
        </div>

        <div className='row reg'>
            <label for="myDropdown">Country/region</label>
                <select id="myDropdown" name="myDropdown">
                    
                    {Region.map(generateRegion)}
                </select>
        </div>

        <div className='row foot'>
            
            <ul>
                <li className='no-bullet'>©2025, Pharmula, Established in 2025 </li>
                 <li><a href="#">Refund Policy</a></li>
                 <li><a href="#">Privacy Policy</a></li>
                <li><a href="/terms">Terms and Conditions</a></li>
                <li><a href="#">Shipping Policy</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer;
