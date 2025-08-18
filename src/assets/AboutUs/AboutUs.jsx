import React from 'react';
import NavBar from '../HomePage/NavBar.jsx';
import Doctor from './Doc.jpg';
import Footer from '../Footer/Footer.jsx';
import pi_2 from './aboutus_2.jpg'
import pi_3 from './pic2_ab.jpg';
import './AboutUs.css'

const photSize = {
  width: '100%',
  height: 'auto',
  borderRadius: '10px',
};

const AboutUs = () => {
  return (
    <div>
      <NavBar />
      <div className="container mt-5" style={{paddingTop : '35px' , border : '0px'}}>
        <h2 className="mt-5" style={{fontWeight : '800'}}>About Us</h2>
        <p className="fw-bold">
          Know more about us, we are more than a pharmacy — we are a family.
        </p>

        <div className="row align-items-center mt-4">
          <div className="col-md-6 p-4n ">
            <img style={photSize} src={Doctor} alt="Family" />
          </div>

          <div className="col-md-6 p-4  back1">
            <h2>Our Mission</h2>
            <p>
            At Pharmula, our mission is to revolutionize healthcare access by delivering genuine, affordable medicines and wellness products to every corner of India. We are committed to making healthcare simpler, safer, and more personal — because we believe good health is a right, not a privilege.
            </p>
          </div>
        </div>



        <div className="row align-items-center mt-4">
          

          <div className="col-md-6 p-4 back1">
            <h2>Founding Story</h2>
            <p>
            Pharmula was born out of a simple yet powerful realization: navigating healthcare shouldn't be a struggle. In 2023, a small team of healthcare professionals and technologists came together with a shared purpose — to build a reliable, user-friendly digital pharmacy that puts patients first. What began as a local initiative quickly grew into a nationwide platform, serving thousands of families with trust and care.
            </p>
          </div>

          <div className="col-md-6 p-4">
            <img style={photSize} src={pi_2} alt="Family" />
          </div>
        </div>


        <div className="row align-items-center mt-4">
          <div className="col-md-6 p-4">
            <img style={photSize} src={pi_3} alt="Family" />
          </div>

          <div className="col-md-6 p-4 back1">
            <h2> Best Pharmacies Near You</h2>
            <p>
            We partner with certified, top-rated pharmacies across India to ensure that every order is fulfilled with the highest standards of quality, safety, and speed. Whether you're in a metro city or a remote village, Pharmula connects you with licensed local pharmacies that you can trust — so you get what you need, when you need it.
            </p>
          </div>
        </div>


      </div>


      <Footer/>
    </div>
  );
};

export default AboutUs;
