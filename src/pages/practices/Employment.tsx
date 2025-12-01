import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../../components/NewHeader';
import NewFooter from '../../components/NewFooter';
import '../SimpleLaw.css';

const Employment = () => {
    return (
        <div>
            <Helmet>
                <title>Employment Law | Fowler Baker Shade PLLC</title>
            </Helmet>

            <NewHeader />

            <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
                <div className="container">
                    <h2>Employment Law</h2>
                    <p>Protecting your rights in the workplace</p>
                </div>
            </section>

            <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Our Employment Law Services</h2>
                <div className="services">
                    <div className="service">
                        <h3>Disability Law</h3>
                        <p>Advocating for disability rights and accommodations.</p>
                    </div>
                    <div className="service">
                        <h3>Employment Agreements</h3>
                        <p>Drafting and reviewing employment contracts.</p>
                    </div>
                    <div className="service">
                        <h3>Noncompete Agreements</h3>
                        <p>Protecting business interests with noncompete clauses.</p>
                    </div>
                    <div className="service">
                        <h3>Workers Compensation - Employee</h3>
                        <p>Helping employees navigate workers compensation claims.</p>
                    </div>
                    <div className="service">
                        <h3>Workers Compensation - Employer</h3>
                        <p>Advising employers on workers compensation matters.</p>
                    </div>
                    <div className="service">
                        <h3>Wrongful Termination</h3>
                        <p>Fighting for employees wrongfully terminated from their jobs.</p>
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

export default Employment;
