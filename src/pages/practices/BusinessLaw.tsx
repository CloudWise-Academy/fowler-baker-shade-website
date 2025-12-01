import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const BusinessLaw = () => {
    return (
        <div>
            <Helmet>
                <title>Business Law | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Business Law</h2>
                    <p>Comprehensive legal support for your business needs</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Business Law Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Business/Asset Purchase Agreements</h3>
                        <p>Expert guidance on buying or selling businesses and assets with tax-efficient structuring.</p>
                    </div>
                    <div className="service">
                        <h3>Buy-Sell Agreements</h3>
                        <p>Protecting business partnerships with comprehensive buy-sell agreements.</p>
                    </div>
                    <div className="service">
                        <h3>Confidentiality Agreements</h3>
                        <p>Safeguarding your business secrets and proprietary information.</p>
                    </div>
                    <div className="service">
                        <h3>Contracts</h3>
                        <p>Drafting and reviewing business contracts to protect your interests.</p>
                    </div>
                    <div className="service">
                        <h3>Corporation Formation</h3>
                        <p>Establishing the right corporate structure for your business.</p>
                    </div>
                    <div className="service">
                        <h3>Employment Agreements</h3>
                        <p>Creating clear employment agreements that protect both parties.</p>
                    </div>
                    <div className="service">
                        <h3>LLC Formation</h3>
                        <p>Setting up limited liability companies with proper legal structure.</p>
                    </div>
                    <div className="service">
                        <h3>Noncompete Agreements</h3>
                        <p>Protecting your business with enforceable noncompete agreements.</p>
                    </div>
                    <div className="service">
                        <h3>Partnerships</h3>
                        <p>Structuring partnership agreements for successful business relationships.</p>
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

export default BusinessLaw;
