import React from 'react';
import { Link } from 'react-router-dom';
import '../pages/SimpleLaw.css';

const NewHeader = () => {
    return (
        <header>
            <div className="container">
                <h1><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Fowler Baker Shade PLLC</Link></h1>
                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li className="dropdown">
                            <span className="dropbtn">Services ▾</span>
                            <div className="dropdown-content">
                                <Link to="/practices/business-law">Business Law</Link>
                                <Link to="/practices/construction">Construction</Link>
                                <Link to="/practices/employment">Employment</Link>
                                <Link to="/practices/estate-planning">Estate Planning</Link>
                                <Link to="/practices/estates">Estates</Link>
                                <Link to="/practices/litigation">Litigation</Link>
                                <Link to="/practices/real-estate">Real Estate</Link>
                            </div>
                        </li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default NewHeader;
