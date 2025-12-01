import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const EstatePlanning = () => {
    return (
        <div>
            <Helmet>
                <title>Estate Planning | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Estate Planning</h2>
                    <p>Securing your legacy and protecting your loved ones</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Estate Planning Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Conservatorships & Guardianships</h3>
                        <p>Establishing legal protection for those who cannot care for themselves.</p>
                    </div>
                    <div className="service">
                        <h3>Living Wills</h3>
                        <p>Documenting your healthcare wishes for the future.</p>
                    </div>
                    <div className="service">
                        <h3>Powers of Attorney</h3>
                        <p>Designating trusted individuals to make decisions on your behalf.</p>
                    </div>
                    <div className="service">
                        <h3>Trusts</h3>
                        <p>Creating trusts to manage and protect your assets.</p>
                    </div>
                    <div className="service">
                        <h3>Wills</h3>
                        <p>Ensuring your wishes are honored after you're gone.</p>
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

export default EstatePlanning;
