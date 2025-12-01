import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const Estates = () => {
    return (
        <div>
            <Helmet>
                <title>Estates & Probate | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Estates & Probate</h2>
                    <p>Guiding you through estate administration with compassion</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Estates Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Ancillary Probate</h3>
                        <p>Handling probate matters for out-of-state property.</p>
                    </div>
                    <div className="service">
                        <h3>Claims against Estates</h3>
                        <p>Representing creditors and beneficiaries in estate claims.</p>
                    </div>
                    <div className="service">
                        <h3>Muniment of Title</h3>
                        <p>Simplified probate process for certain estates.</p>
                    </div>
                    <div className="service">
                        <h3>Probate Administration</h3>
                        <p>Complete estate administration services.</p>
                    </div>
                    <div className="service">
                        <h3>Small Estate Affidavits</h3>
                        <p>Streamlined process for smaller estates.</p>
                    </div>
                    <div className="service">
                        <h3>Spousal Rights</h3>
                        <p>Protecting spousal inheritance rights.</p>
                    </div>
                    <div className="service">
                        <h3>TennCare Claims</h3>
                        <p>Handling TennCare estate recovery claims.</p>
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

export default Estates;
