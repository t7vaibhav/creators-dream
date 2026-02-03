import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const CommunityCTA = () => {
  return (
    <section className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg" 
          alt="Abstract Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]"></div>
        
        {/* Animated Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#FFE500] rounded-full animate-float opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#9D4EDD] rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#FF6B6B] rounded-full animate-float opacity-60" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Main Content */}
        <div className="glass-card rounded-3xl p-12 md:p-16 shadow-xl-3d reveal-on-scroll relative overflow-hidden">
          {/* Gradient Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#9D4EDD]/10 via-[#FFE500]/10 to-[#FF6B6B]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"></div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight relative z-10">
            You Create. <br />
            <span className="text-[#FFE500] relative inline-block">
              We Help You Grow.
              {/* Text underline animation */}
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#FFE500] to-[#FFD700] transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>
            </span>
          </h2>
          
          <p className="text-xl text-[#B8B8B8] mb-10 max-w-2xl mx-auto leading-relaxed relative z-10">
            Join thousands of creators who are building their dream careers with brand partnerships that matter.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <a
              href="#join"
              className="group relative bg-[#FFE500] text-[#0a0a0a] px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center overflow-hidden btn-hover-lift"
            >
              <span className="relative z-10">Join Now</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="relative border-2 border-[#25D366] text-[#25D366] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#25D366] hover:text-white transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center group overflow-hidden"
            >
              <MessageCircle size={20} className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">Chat on WhatsApp</span>
              {/* Border glow */}
              <div className="absolute inset-0 bg-[#25D366] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFE500] rounded-full blur-3xl opacity-10 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#9D4EDD] rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </section>
  );
};

export default CommunityCTA;
