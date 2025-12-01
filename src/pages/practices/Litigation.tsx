import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const Litigation = () => {
    return (
        <div>
            <Helmet>
                <title>Litigation | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Litigation</h2>
                    <p>Aggressive representation for complex disputes</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Litigation Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Adverse Possession</h3>
                        <p>Litigating property ownership through adverse possession claims.</p>
                    </div>
                    <div className="service">
                        <h3>Boundary Line Disputes</h3>
                        <p>Resolving property boundary conflicts.</p>
                    </div>
                    <div className="service">
                        <h3>Breach of Fiduciary Duty</h3>
                        <p>Holding fiduciaries accountable for breaches of duty.</p>
                    </div>
                    <div className="service">
                        <h3>Business Owner Disputes</h3>
                        <p>Resolving conflicts between business partners and owners.</p>
                    </div>
                    <div className="service">
                        <h3>Commercial Collections</h3>
                        <p>Recovering debts owed to businesses.</p>
                    </div>
                    <div className="service">
                        <h3>Commercial Lawsuits</h3>
                        <p>Representing businesses in commercial litigation.</p>
                    </div>
                    <div className="service">
                        <h3>Detainer Actions</h3>
                        <p>Handling eviction and detainer proceedings.</p>
                    </div>
                    <div className="service">
                        <h3>Easements/Rights of Way</h3>
                        <p>Litigating property access and easement disputes.</p>
                    </div>
                    <div className="service">
                        <h3>Fraudulent Transfers</h3>
                        <p>Challenging fraudulent asset transfers.</p>
                    </div>
                    <div className="service">
                        <h3>Insurance Disputes</h3>
                        <p>Fighting for fair insurance claim resolutions.</p>
                    </div>
                    <div className="service">
                        <h3>Partition Lawsuits</h3>
                        <p>Dividing jointly owned property through partition actions.</p>
                    </div>
                    <div className="service">
                        <h3>Title Issues</h3>
                        <p>Resolving property title disputes and defects.</p>
                    </div>
                    <div className="service">
                        <h3>Will Contests</h3>
                        <p>Challenging or defending the validity of wills.</p>
                    </div>
                    <div className="service">
                        <h3>Will/Trust Litigation</h3>
                        <p>Resolving disputes regarding the interpretation and administration of wills and trusts.</p>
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

export default Litigation;
