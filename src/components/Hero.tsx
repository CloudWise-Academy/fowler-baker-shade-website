import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <div className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
      {/* Premium Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/hero_bg_premium.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Subtle Cinematic Gradient - Preserves Image Quality */}
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(213,82%,9%)]/90 via-[hsl(213,82%,9%)]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(213,82%,9%)] via-transparent to-transparent opacity-80" />
      </div>

      <div className="container relative z-10 px-6 mx-auto h-full flex flex-col justify-center pb-32">
        <div className="max-w-3xl pt-20">
          {/* Trust Badge - Minimal & Elegant */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/90 font-accent text-xs tracking-widest uppercase mb-8 fade-in-up">
            <Star className="w-3 h-3 fill-[hsl(43,74%,49%)] text-[hsl(43,74%,49%)]" />
            <span>Serving Johnson City Since 1975</span>
          </div>

          {/* Main Headline - Clean & Powerful */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-8 leading-[1.1] tracking-tight fade-in-up stagger-1">
            We Don't Just <br />
            Handle Cases. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(43,74%,49%)] to-[#F5E6CA]">
              We Protect Futures.
            </span>
          </h1>

          {/* Subheading - Readable & Human */}
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed fade-in-up stagger-2">
            Experience the peace of mind that comes from having a dedicated legal team treating you like family, not just another file number.
          </p>

          {/* Minimal Actions */}
          <div className="flex flex-col sm:flex-row gap-6 fade-in-up stagger-3">
            <Link
              to="/contact"
              className="group px-8 py-4 bg-[hsl(43,74%,49%)] hover:bg-[hsl(41,100%,38%)] text-white font-accent font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-[hsl(43,74%,49%)]/20"
            >
              Start Your Conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/about"
              className="px-8 py-4 text-white font-accent font-semibold hover:text-[hsl(43,74%,49%)] transition-colors flex items-center justify-center gap-2"
            >
              Meet The Partners
            </Link>
          </div>
        </div>
      </div>

      {/* Ultra-Minimal Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-[hsl(213,82%,9%)]/30 backdrop-blur-sm py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-8 text-white/60 font-accent text-sm tracking-wider uppercase">
            <span>Honest Counsel</span>
            <span className="hidden sm:inline">•</span>
            <span>Aggressive Representation</span>
            <span className="hidden sm:inline">•</span>
            <span>Unwavering Support</span>
          </div>
        </div>
      </div>
    </div>
  );
};

