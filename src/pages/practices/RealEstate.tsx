import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const RealEstate = () => {
    return (
        <div>
            <Helmet>
                <title>Real Estate Law | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Real Estate Law</h2>
                    <p>Protecting your property interests</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Real Estate Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Boundary Line Disputes</h3>
                        <p>Resolving property boundary conflicts and surveys.</p>
                    </div>
                    <div className="service">
                        <h3>Closings</h3>
                        <p>Handling real estate closings and transactions.</p>
                    </div>
                    <div className="service">
                        <h3>Deeds & Easements</h3>
                        <p>Drafting and reviewing deeds and easement agreements.</p>
                    </div>
                    <div className="service">
                        <h3>Real Estate Litigation</h3>
                        <p>Representing clients in real estate disputes.</p>
                    </div>
                    <div className="service">
                        <h3>Partitions</h3>
                        <p>Dividing jointly owned real property.</p>
                    </div>
                    <div className="service">
                        <h3>Title Issues</h3>
                        <p>Resolving title defects and disputes.</p>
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

export default RealEstate;
