import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../components/NewHeader';
import NewFooter from '../components/NewFooter';
import './SimpleLaw.css';

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Fowler Baker Shade PLLC | Johnson City Law Firm</title>
            </Helmet>

            <NewHeader />


            <section className="hero" style={{ background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Trusted Legal Representation For Your Peace of Mind</h2>
                    <p>Personalized client attention combined with old-fashioned hard work</p>
                    <Link className="btn" to="/contact">Request Meeting</Link>
                </div>
            </section>

            <section className="about-section">
                <div className="container">
                    <h2>About Our Firm</h2>
                    <p>
                        At Fowler Baker Shade PLLC we have one job: solve our clients' problems by combining old-fashioned hard work with personalized attention.
                    </p>
                    <p>
                        We examine issues outside the legal vacuum and provide solutions and advice that fit our clients' legal, business, and personal needs. Because we focus on our clients' needs, we have developed a reputation for handling unusual and difficult cases.
                    </p>
                </div>
            </section>

            <section className="services" id="services">
                <Link to="/practices/business-law" className="service-link">
                    <div className="service">
                        <h3>Business Law</h3>
                        <p>Comprehensive legal support for businesses, from formation to contracts and beyond.</p>
                    </div>
                </Link>
                <Link to="/practices/construction" className="service-link">
                    <div className="service">
                        <h3>Construction</h3>
                        <p>Expert representation for contractors, subcontractors, and property owners.</p>
                    </div>
                </Link>
                <Link to="/practices/employment" className="service-link">
                    <div className="service">
                        <h3>Employment</h3>
                        <p>Protecting your rights in the workplace with dedicated legal counsel.</p>
                    </div>
                </Link>
                <Link to="/practices/estate-planning" className="service-link">
                    <div className="service">
                        <h3>Estate Planning</h3>
                        <p>Securing your legacy and protecting your loved ones for the future.</p>
                    </div>
                </Link>
                <Link to="/practices/estates" className="service-link">
                    <div className="service">
                        <h3>Estates</h3>
                        <p>Guiding you through probate and estate administration with compassion.</p>
                    </div>
                </Link>
                <Link to="/practices/litigation" className="service-link">
                    <div className="service">
                        <h3>Litigation</h3>
                        <p>Aggressive representation for complex disputes and legal matters.</p>
                    </div>
                </Link>
                <Link to="/practices/real-estate" className="service-link">
                    <div className="service">
                        <h3>Real Estate</h3>
                        <p>Protecting your property interests in transactions and disputes.</p>
                    </div>
                </Link>
            </section>

            <NewFooter />
        </div>
    );
};

export default Home;
