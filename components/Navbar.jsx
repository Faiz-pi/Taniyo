import React from "react";
import "./navbar.css";

function Navbar(){
    return(
        <nav>
            <h1>Taniyo</h1>
            <div className="search-bar">
                <input type="text" placeholder="Search" />
                <button className="search-btn">Search</button>
            </div>
            <div className="options">
                <ul>
                    <li><button className="login-btn">Login</button></li>
                    <li><button className="signup-btn">Sign up</button></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;