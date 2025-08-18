import React , {useState} from 'react'
import './LoginSignUp.css'
/*Below are the images for the login page */
import user_icon from './user_icon.png'
import password_icon from './password.png'
import email_icon from './email.jpeg'


const LoginSignUp = () => {
    
    const [action,setAction] = useState('Sign Up');

    const [showPass,setShowPass] = useState('text');    
    

    return(
        
        <div className='container'> 

            <div className='Header'>
                <div className='text'>{action}</div>
                <div className='underline'></div>
            </div>

            <div className='inputs'>

                <div className='input'>
                    <img src={user_icon} height='20px' width='20px' alt='User_icon'/>
                    <input type='text' placeholder='Username'/>
                </div>

                {action==='Login' ? (<div></div> ): (<div className='input'>
                    <img src={email_icon} height='20px' width='20px' alt='User_icon'/>
                    <input type='email' placeholder='Email id'/>
                </div>)}
                
                <div className='input'>
                    <img src={password_icon} height='20px' width='20px' alt='User_icon'/>
                    <input type={showPass} id='pass' placeholder='Password'/>
                </div>


            </div>
            <button className='visible' onClick={() => setShowPass(showPass === 'text' ? 'password' : 'text')} >show</button>
            {action==='Sign Up' ? <div></div> : <div className='forgot-password'> Forgot Password ? <span>click here</span> </div>}    
            
            
            <div className='submit-container'>
                <div className={action==='Login'?'submit gray':'submit'} onClick={()=>{setAction('Sign Up')}}>Sign Up</div>
                <a className={action==='Sign Up' ? 'submit' : 'submit gray'} onClick={()=>{setAction('Login')}} href='/'>Login In</a>

            </div>
        </div>

    )

}

export default LoginSignUp;
