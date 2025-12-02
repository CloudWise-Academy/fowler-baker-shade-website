
import { Helmet } from 'react-helmet-async';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { Link } from 'react-router-dom';
import { Scale, ArrowRight, Briefcase, Building2, Users, FileText, Home as HomeIcon, Gavel, Heart, Shield, Clock } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-body">
            <Helmet>
                <title>Fowler Baker Shade PLLC | Johnson City Law Firm</title>
            </Helmet>

            <Navigation />

            {/* Hero Section - Adjusted for Nav Overlap if needed, though Hero usually handles its own padding */}
            <Hero />

            {/* About Section - Split Layout for Personality */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <div className="relative z-10">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-[hsl(43,74%,49%)]/10 text-[hsl(43,74%,49%)] font-accent font-bold text-sm tracking-widest mb-6 border border-[hsl(43,74%,49%)]/20">
                                OUR STORY
                            </div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
                                More Than Just Lawyers. <br />
                                <span className="text-gradient-gold">We Are Your Advocates.</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                At Fowler Baker Shade PLLC, we believe the law is about people, not just cases. For over 50 years, we've been the steady hand and strong voice for families and businesses in Johnson City.
                            </p>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                We don't just sit behind desks; we stand beside you. Whether you're navigating a complex business deal or facing a personal legal challenge, we combine old-fashioned hard work with a modern, compassionate approach to get the results you deserve.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link to="/about" className="px-8 py-4 bg-[hsl(213,82%,9%)] text-white font-accent font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                    Meet Our Team
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link to="/contact" className="px-8 py-4 bg-white border-2 border-[hsl(213,82%,9%)]/10 text-[hsl(213,82%,9%)] font-accent font-bold rounded-lg hover:bg-[hsl(213,82%,9%)]/5 transition-all duration-300">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        {/* Image Side - Warm & Welcoming */}
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-[hsl(43,74%,49%)]/20 to-transparent rounded-[2rem] blur-2xl -z-10" />
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/50 aspect-[4/3] group">
                                {/* Placeholder for the team image we will generate */}
                                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">
                                    [Warm Team Image Placeholder]
                                </div>
                                <img
                                    src="/team-meeting.png"
                                    alt="The Fowler Baker Shade Team"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(213,82%,9%)]/60 to-transparent opacity-60" />

                                {/* Floating Badge */}
                                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-xl max-w-xs border border-white/50">
                                    <p className="font-display font-bold text-2xl text-[hsl(213,82%,9%)] mb-1">50+ Years</p>
                                    <p className="font-accent text-sm text-muted-foreground">Of dedicated service to our community</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us - Warmth & Personality */}
            <section className="py-24 bg-[hsl(213,48%,18%)] text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Why Neighbors Trust Us</h2>
                        <p className="text-white/70 text-lg leading-relaxed">
                            Legal matters can be cold and intimidating. We strive to be the opposite.
                            Here is what you can expect when you walk through our doors.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-[hsl(43,74%,49%)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[hsl(43,74%,49%)]/20">
                                <Heart className="w-7 h-7 text-[hsl(213,82%,9%)] fill-current" />
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-4">Compassionate Counsel</h3>
                            <p className="text-white/70 leading-relaxed">
                                We listen first. Understanding your story and your goals is the foundation of our representation. You are never just a case file to us.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-[hsl(43,74%,49%)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[hsl(43,74%,49%)]/20">
                                <Shield className="w-7 h-7 text-[hsl(213,82%,9%)] fill-current" />
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-4">Unwavering Protection</h3>
                            <p className="text-white/70 leading-relaxed">
                                While we are warm with our clients, we are fierce in their defense. We use every legal tool available to protect your rights and interests.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-[hsl(43,74%,49%)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[hsl(43,74%,49%)]/20">
                                <Clock className="w-7 h-7 text-[hsl(213,82%,9%)]" />
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-4">Timely Communication</h3>
                            <p className="text-white/70 leading-relaxed">
                                The legal process is stressful enough without being left in the dark. We promise clear, consistent updates every step of the way.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Practice Areas Section - Modern Cards */}
            <section className="py-24 bg-muted/30" id="services">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                            Our Practice Areas
                        </h2>
                        <div className="h-1 w-24 bg-gradient-accent mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Business Law */}
                        <Link
                            to="/practices/business-law"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <Briefcase className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Business Law
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Comprehensive legal support for businesses, from formation to contracts and beyond.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Construction */}
                        <Link
                            to="/practices/construction"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <Building2 className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Construction
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Expert representation for contractors, subcontractors, and property owners.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Employment */}
                        <Link
                            to="/practices/employment"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <Users className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Employment
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Protecting your rights in the workplace with dedicated legal counsel.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Estate Planning */}
                        <Link
                            to="/practices/estate-planning"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <FileText className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Estate Planning
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Securing your legacy and protecting your loved ones for the future.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Estates */}
                        <Link
                            to="/practices/estates"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <HomeIcon className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Estates
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Guiding you through probate and estate administration with compassion.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Litigation */}
                        <Link
                            to="/practices/litigation"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300"
                        >
                            <Gavel className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Litigation
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Aggressive representation for complex disputes and legal matters.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>

                        {/* Real Estate */}
                        <Link
                            to="/practices/real-estate"
                            className="group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-300 md:col-span-2 lg:col-span-1"
                        >
                            <Scale className="h-12 w-12 text-[hsl(43,74%,49%)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-[hsl(43,74%,49%)] transition-colors">
                                Real Estate
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                Protecting your property interests in transactions and disputes.
                            </p>
                            <div className="flex items-center text-[hsl(43,74%,49%)] font-accent font-semibold text-sm">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
