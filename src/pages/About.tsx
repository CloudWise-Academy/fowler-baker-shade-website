import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NewHeader from '../components/NewHeader';
import NewFooter from '../components/NewFooter';
import './SimpleLaw.css';

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About Us | Fowler Baker Shade PLLC</title>
      </Helmet>

      <NewHeader />

      <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
        <div className="container">
          <h2>About Fowler Baker Shade PLLC</h2>
          <p>Trusted legal representation in Johnson City</p>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <h2 style={{ color: '#004b8d', marginBottom: '30px', textAlign: 'center' }}>Our Story</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px' }}>
            At Fowler Baker Shade PLLC we have one job: solve our clients' problems by combining old-fashioned hard work with personalized attention.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px' }}>
            We examine issues outside the legal vacuum and provide solutions and advice that fit our clients' legal, business, and personal needs. Because we focus on our clients' needs, we have developed a reputation for handling unusual and difficult cases.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px' }}>
            Our attorneys have decades of combined experience serving clients throughout Johnson City and the surrounding areas. We are committed to providing exceptional legal representation with integrity and dedication.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2 style={{ color: '#004b8d', marginBottom: '30px' }}>Why Choose Us</h2>
          <div className="services">
            <div className="service">
              <h3>Experienced Attorneys</h3>
              <p>Our team has decades of combined legal experience across multiple practice areas.</p>
            </div>
            <div className="service">
              <h3>Personalized Attention</h3>
              <p>We take the time to understand your unique situation and provide tailored solutions.</p>
            </div>
            <div className="service">
              <h3>Proven Results</h3>
              <p>We have a track record of successful outcomes for our clients.</p>
            </div>
            <div className="service">
              <h3>Local Knowledge</h3>
              <p>Deep understanding of Tennessee law and the local court system.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <h2 style={{ color: '#004b8d', marginBottom: '40px', textAlign: 'center' }}>Our Attorneys</h2>

        <div className="attorneys-grid">
          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Arthur M. Fowler III</h3>
              <p>
                When I graduated from the University of Memphis, Cecil C. Humphreys Law School, in 2002, I thought I wanted to be a generalist—doing a little of everything—just like my father. Then around 2005, I had my first probate case and decided that this is the area of law I want to focus on. Since 2005, I have been slowly narrowing my practice to focus primarily on probate. Today, probate related cases constitute 70% of my practice.
              </p>
              <p>
                In 2019, I became a Rule 31 Listed General Civil Mediator. I only mediate probate disputes, will contests, trust litigation, and real property disputes as those are the areas I can best assist the parties.
              </p>
            </div>
          </div>

          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Philip R. Baker</h3>
              <p>
                Philip Baker concentrates his practice in labor and employment matters and medical practice management/transitions. Mr. Baker frequently provides counsel and advice to employers on employment matters, including FMLA, discharge, anti-discrimination, anti-harassment, and workers’ compensation.
              </p>
              <p>
                Mr. Baker is married to Dr. Ashley Baker, and they reside in Jonesborough, Tennessee, along with their three children.
              </p>
            </div>
          </div>

          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Jason S. Shade</h3>
              <p>
                Jason Shade concentrates his practice in the areas of bankruptcy, creditors’ rights law, real estate law, construction law and commercial litigation. Mr. Shade has worked extensively with special servicers in wide-ranging commercial mortgage-backed security matters including foreclosure, receiverships, defense of borrower litigation and guarantor recovery.
              </p>
              <p>
                Formerly associated with Baker, Donelson, Bearman, Caldwell and Berkowitz in its Tri-Cities office, Mr. Shade is a founding member of Ensley, Baker & Shade, PLLC.
              </p>
            </div>
          </div>

          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Kathleen Morris</h3>
              <p>
                I focus my practice on estate planning, which includes wills, trusts, long term care Medicaid planning, and conservatorships/guardianships. My passion is helping clients obtain the legal tools they need to ensure that they and their loved ones are cared for according to their wishes.
              </p>
              <p>
                After growing up in neighboring Asheville, I attended and graduated from North Carolina State University. I then attended and graduated from George Mason University School of Law.
              </p>
            </div>
          </div>

          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Erik J. Zetterberg</h3>
              <p>
                Erik Zetterberg concentrates his practice in the areas of business formations and transitions and estate planning. He regularly assists professional practices and small businesses with ownership transitions and advises entrepreneurs and non-profits in the business start-up process.
              </p>
              <p>
                Mr. Zetterberg joined Ensley, Baker & Shade, PLLC as an associate attorney in June of 2016.
              </p>
            </div>
          </div>

          <div className="attorney-card">
            <div className="attorney-photo">
              [Photo Placeholder]
            </div>
            <div className="attorney-info">
              <h3>Arthur M. Fowler (1945 - 2023)</h3>
              <p>
                I have been practicing law in Tennessee for nearly 50 years. During this time, I focused my practice in the areas of civil and commercial litigation, contracts, insurance disputes, land use, business law, and wills and estates.
              </p>
              <p>
                I served on active duty in the U.S. Army from 1968 to 1970 obtaining the rank of First Lieutenant and was awarded the Bronze Star, the Vietnamese Cross of Gallantry, and the Combat Infrantryman’s Badge.
              </p>
            </div>
          </div>
        </div>
      </section>

      <NewFooter />
    </div>
  );
};

export default About;

