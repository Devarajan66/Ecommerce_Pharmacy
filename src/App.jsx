import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginSignUp from './assets/LoginSignup/LoginSignUp.jsx';
import AboutUs from './assets/AboutUs/AboutUs.jsx';
/*the Above is the syntax to add component to this main file*/ 
import HomePage from './assets/HomePage/HomePage.jsx';
import FaqPage from './assets/FaqPage/FaqPage.jsx';
import { Route, Routes } from 'react-router-dom';
import Cart from './assets/HomePage/Cart.jsx';
import Login1 from './assets/LoginSignup/Login1.jsx';
import TermsAndConditions from './assets/TermsAndConditions/TermsAndConditions.jsx';
import Checkout from './assets/HomePage/Checkout.jsx';


function App() {
  const [count, setCount] = useState(0)

  return (
  
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/faqpage' element={<FaqPage/>}/>
        <Route path='/aboutus' element={<AboutUs/>}/>
        <Route path='/login' element={<Login1/>}/>
        <Route path='/terms' element={<TermsAndConditions/>}/>
        <Route path='/checkout' element={<Checkout/>} />
        </Routes>

      

              
      
  
  )
}

export default App
