import React from "react";
import '../styles/navbar.css'

const Navbar = () => {

    return(
        <div className='navbarOuterDiv'>
            <div style={{display:'flex'}}>
                <p className='menuItems'>Home</p>
                <p className='menuItems'>About</p>
            </div>
            <div class='logo'>
                MY ART GALLERY
            </div>
            <div style={{display:'flex'}}>
                <p className='menuItems'>Cart</p>
                <p className='menuItems'>Login</p>
                <p className='menuItems'>Sign In</p>
            </div>
        </div>
    )
}


export default Navbar;