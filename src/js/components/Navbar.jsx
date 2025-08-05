import React from "react"; 
import { useRef } from 'react';

const Navbar = () => {
    const menuRef = useRef(null);
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
           <div className="container"> 
                <a className="navbar-brand">Coder$</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"> 
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div ref={menuRef} id="navbarSupportedContent" className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Servicies</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Contact</a>
                        </li>
                    </ul>
                </div> 
           </div>
        </nav>

    );
}

export default Navbar;
