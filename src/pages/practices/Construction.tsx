import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const Construction = () => {
    return (
        <div>
            <Helmet>
                <title>Construction Law | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Construction Law</h2>
                    <p>Expert legal representation for construction matters</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Construction Law Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Construction Law Litigation</h3>
                        <p>Aggressive representation in construction disputes and litigation.</p>
                    </div>
                    <div className="service">
                        <h3>Contractor Representation</h3>
                        <p>Protecting contractors' rights in disputes and negotiations.</p>
                    </div>
                    <div className="service">
                        <h3>Homeowner Representation</h3>
                        <p>Advocating for homeowners in construction-related matters.</p>
                    </div>
                    <div className="service">
                        <h3>Mechanic's Liens</h3>
                        <p>Filing and defending against mechanic's liens.</p>
                    </div>
                    <div className="service">
                        <h3>Defect Claims</h3>
                        <p>Handling construction defect claims and disputes.</p>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link className="btn" to="/contact">Schedule a Consultation</Link>
                </div>
            </section>

            <NewFooter />
        </div>
    );
};

export default Construction;
