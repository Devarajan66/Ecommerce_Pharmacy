import React, { useState } from 'react';
import './NavBar.css'
import NavLogo from './images/caduceus.png';
import kart from './images/kart.svg';
import { Link } from 'react-router-dom';


const NavBar = ({setShow}) => {
    return (
        <div>

            <nav class="navbar navbar-expand-lg fixed-top">
                <div class="container-fluid gap-2">
                    <i class="navbar-brand me-auto" onClick={()=>setShow(true)}>
                        <img style={{height:'65px',width:'65px',marginLeft : '15px'}}src={NavLogo}/>
                    </i>
                   
                    <div class="offcanvas offcanvas-end " tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                        <div class="offcanvas-header">
                            <h5 class="offcanvas-title" id="offcanvasNavbarLabel">LOGO</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                        </div>
                        <div class="offcanvas-body size3">
                            <ul class="navbar-nav justify-content-center flex-grow-1 pe-3">
                                <li class="nav-item">
                                <Link className="nav-link active mx-lg-2" aria-current="page" to="/">Home</Link>
                                </li>
                                <li class="nav-item">
                                <Link className="nav-link mx-lg-2" to="/aboutus">About</Link>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link mx-lg-2" href="#">Link</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link mx-lg-2" href="#">Women Care</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link mx-lg-2" href="#">Home Essentials</a>
                                </li>
                                
                            </ul>

                        </div>
                    </div>

                    <i onClick={()=>setShow(false)}>
                        <img src={kart} alt="cart" className="kart1" />
                    </i>
                    
                    <a href='/login' className='login-button'>Login</a>
                    
                    <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                </div>
            </nav>


        </div>
    )
}

export default NavBar;