import React from 'react';
import { Helmet } from 'react-helmet-async';
import NewHeader from '../components/NewHeader';
import NewFooter from '../components/NewFooter';
import './SimpleLaw.css';

const Contact = () => {
  return (
    <div>
      <Helmet>
        <title>Contact Us | Fowler Baker Shade PLLC</title>
      </Helmet>

      <NewHeader />

      <section className="hero" style={{ padding: '80px 20px', background: "linear-gradient(rgba(0, 75, 141, 0.7), rgba(0, 75, 141, 0.7)), url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80') center/cover no-repeat" }}>
        <div className="container">
          <h2>Contact Us</h2>
          <p>Get in touch with our experienced legal team</p>
        </div>
      </section>

      <section className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div>
            <h2 style={{ color: '#004b8d', marginBottom: '20px' }}>Get In Touch</h2>
            <p style={{ marginBottom: '20px' }}>
              We are here to help you with your legal needs. Please contact us to schedule a consultation.
            </p>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Johnson City Office</h3>
              <p>130 E Market St<br />Johnson City, TN 37604</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Additional Office</h3>
              <p>801F Sunset Drive, Suite 2<br />Johnson City, TN 37604</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Phone</h3>
              <p>(423) 929-3000</p>
            </div>
          </div>

          <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '4px' }}>
            <h2 style={{ color: '#004b8d', marginBottom: '20px' }}>Send Us a Message</h2>
            <form>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Name</label>
                <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                <input type="email" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Phone</label>
                <input type="tel" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Message</label>
                <textarea rows={4} style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
              </div>
              <button type="submit" className="btn" style={{ border: 'none', cursor: 'pointer', width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '60px' }}>
        <h2 style={{ color: '#004b8d', marginBottom: '40px', textAlign: 'center' }}>Our Locations</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div>
            <h3 style={{ color: '#004b8d', marginBottom: '15px', textAlign: 'center' }}>130 E Market St</h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.8287766!2d-82.3538!3d36.3134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885a85e7e7e7e7e7%3A0x7e7e7e7e7e7e7e7e!2s130%20E%20Market%20St%2C%20Johnson%20City%2C%20TN%2037604!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '4px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="130 E Market St Location"
            ></iframe>
          </div>
          <div>
            <h3 style={{ color: '#004b8d', marginBottom: '15px', textAlign: 'center' }}>801F Sunset Drive, Suite 2</h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.8287766!2d-82.3538!3d36.3134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885a85e7e7e7e7e7%3A0x7e7e7e7e7e7e7e7e!2s801F%20Sunset%20Dr%2C%20Johnson%20City%2C%20TN%2037604!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '4px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="801F Sunset Drive Location"
            ></iframe>
          </div>
        </div>
      </section>

      <NewFooter />
    </div>
  );
};

export default Contact;
