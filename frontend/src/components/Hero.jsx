import React, { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1604079628040-94301bb21b91" 
          alt="Creative Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
        
        {/* Abstract Shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#9D4EDD]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFE500]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FFE500]/10 border border-[#FFE500]/30 rounded-full px-4 py-2 mb-8">
            <Play size={16} className="text-[#FFE500]" fill="#FFE500" />
            <span className="text-[#FFE500] text-sm font-semibold">India's Creator-First Platform</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            <span className="text-white">Where Creators Turn</span>
            <br />
            <span className="text-[#FFE500]">Passion Into Progress</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl lg:text-2xl text-[#B8B8B8] max-w-3xl mx-auto mb-12 leading-relaxed">
            Helping creators collaborate with brands, grow influence, and build sustainable careers in the creator economy.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#join"
              className="group bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFE500]/30 hover:-translate-y-1 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#FFE500] text-[#FFE500] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFE500] hover:text-[#0a0a0a] transition-all duration-300 w-full sm:w-auto text-center"
            >
              Chat with Us
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#FFE500]/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#FFE500] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
