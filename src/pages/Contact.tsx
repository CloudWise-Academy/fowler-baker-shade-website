import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[hsl(43,74%,49%)]/30">
      <Helmet>
        <title>Contact Us | Fowler Baker Shade PLLC</title>
      </Helmet>

      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(213,82%,9%)] via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 px-6 mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 fade-in-up stagger-1 leading-tight">
            Start the <span className="text-gradient-gold">Conversation</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed fade-in-up stagger-2">
            Legal challenges can be overwhelming, but you don't have to face them alone.
            Reach out today for a free consultation with our experienced team.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-gray-50 relative">
        <div className="container px-6 mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Contact Info */}
            <div className="space-y-12 fade-in-up stagger-3">
              <div>
                <h2 className="text-3xl font-display font-bold text-[hsl(213,82%,9%)] mb-6">
                  Get In Touch
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Whether you have a question about your case or need immediate legal assistance,
                  our team is ready to listen. We offer free initial consultations for many of our practice areas.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-[hsl(213,82%,9%)]/5 flex items-center justify-center group-hover:bg-[hsl(43,74%,49%)] transition-colors duration-300">
                      <Phone className="w-5 h-5 text-[hsl(213,82%,9%)] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[hsl(213,82%,9%)] mb-1">Call Us</h3>
                      <p className="text-gray-600 mb-1">Available 24/7 for emergencies</p>
                      <a href="tel:4239293000" className="text-xl font-bold text-[hsl(43,74%,49%)] hover:text-[hsl(41,100%,38%)] transition-colors">
                        (423) 929-3000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-[hsl(213,82%,9%)]/5 flex items-center justify-center group-hover:bg-[hsl(43,74%,49%)] transition-colors duration-300">
                      <Mail className="w-5 h-5 text-[hsl(213,82%,9%)] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[hsl(213,82%,9%)] mb-1">Email Us</h3>
                      <p className="text-gray-600 mb-1">We typically respond within 2 hours</p>
                      <a href="mailto:info@fowlerbakershade.com" className="font-medium text-[hsl(213,82%,9%)] hover:text-[hsl(43,74%,49%)] transition-colors">
                        info@fowlerbakershade.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-[hsl(213,82%,9%)]/5 flex items-center justify-center group-hover:bg-[hsl(43,74%,49%)] transition-colors duration-300">
                      <Clock className="w-5 h-5 text-[hsl(213,82%,9%)] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[hsl(213,82%,9%)] mb-1">Office Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                      <p className="text-gray-500 text-sm">Weekend appointments available by request</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Locations List */}
              <div>
                <h3 className="font-display font-bold text-2xl text-[hsl(213,82%,9%)] mb-6">Our Offices</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <MapPin className="w-6 h-6 text-[hsl(43,74%,49%)] mb-4" />
                    <h4 className="font-bold text-[hsl(213,82%,9%)] mb-2">Johnson City (Main)</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      130 E Market St<br />
                      Johnson City, TN 37604
                    </p>
                  </div>
                  <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <MapPin className="w-6 h-6 text-[hsl(43,74%,49%)] mb-4" />
                    <h4 className="font-bold text-[hsl(213,82%,9%)] mb-2">Sunset Drive</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      801F Sunset Drive, Suite 2<br />
                      Johnson City, TN 37604
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="fade-in-up stagger-4">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(43,74%,49%)]/5 rounded-full blur-3xl -mr-16 -mt-16" />

                <h2 className="text-2xl font-display font-bold text-[hsl(213,82%,9%)] mb-2">Send Us a Message</h2>
                <p className="text-gray-500 mb-8 text-sm">All communications are strictly confidential.</p>

                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[hsl(213,82%,9%)]">First Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[hsl(43,74%,49%)] focus:ring-1 focus:ring-[hsl(43,74%,49%)] outline-none transition-all bg-gray-50 focus:bg-white" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-[hsl(213,82%,9%)]">Last Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[hsl(43,74%,49%)] focus:ring-1 focus:ring-[hsl(43,74%,49%)] outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[hsl(213,82%,9%)]">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[hsl(43,74%,49%)] focus:ring-1 focus:ring-[hsl(43,74%,49%)] outline-none transition-all bg-gray-50 focus:bg-white" placeholder="john@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[hsl(213,82%,9%)]">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[hsl(43,74%,49%)] focus:ring-1 focus:ring-[hsl(43,74%,49%)] outline-none transition-all bg-gray-50 focus:bg-white" placeholder="(555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[hsl(213,82%,9%)]">How can we help?</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[hsl(43,74%,49%)] focus:ring-1 focus:ring-[hsl(43,74%,49%)] outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="Please briefly describe your legal matter..." />
                  </div>

                  <Button className="w-full py-6 bg-gradient-accent hover:shadow-glow text-[hsl(213,82%,9%)] font-bold text-lg hover:scale-[1.02] transition-all duration-300">
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </Button>

                  <p className="text-xs text-center text-gray-400 mt-4">
                    By submitting this form, you agree to our privacy policy. No attorney-client relationship is formed until a written agreement is signed.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maps Section */}
      <section className="py-20 bg-white">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-[hsl(213,82%,9%)] mb-4">Visit Our Offices</h2>
            <p className="text-gray-600">Conveniently located in the heart of Johnson City</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[400px] relative group">
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm">
                <span className="font-bold text-[hsl(213,82%,9%)]">Main Office</span>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.8287766!2d-82.3538!3d36.3134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885a85e7e7e7e7e7%3A0x7e7e7e7e7e7e7e7e!2s130%20E%20Market%20St%2C%20Johnson%20City%2C%20TN%2037604!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="130 E Market St Location"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[400px] relative group">
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm">
                <span className="font-bold text-[hsl(213,82%,9%)]">Sunset Drive</span>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.8287766!2d-82.3538!3d36.3134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885a85e7e7e7e7e7%3A0x7e7e7e7e7e7e7e7e!2s801F%20Sunset%20Dr%2C%20Johnson%20City%2C%20TN%2037604!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="801F Sunset Drive Location"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
