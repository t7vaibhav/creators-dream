import React, { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;
    setMousePosition({ x, y });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      onMouseMove={handleMouseMove}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1604079628040-94301bb21b91" 
          alt="Creative Background"
          className="w-full h-full object-cover opacity-20"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px) scale(1.1)`,
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
        
        {/* Abstract Shapes with Parallax */}
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-[#9D4EDD]/10 rounded-full blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * 1.5}px, ${mousePosition.y * 1.5}px)`,
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFE500]/10 rounded-full blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)`,
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge with 3D effect */}
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-8 shadow-lg hover:scale-105 transition-transform duration-300 group">
            <Play size={16} className="text-[#FFE500] group-hover:scale-110 transition-transform duration-300" fill="#FFE500" />
            <span className="text-[#FFE500] text-sm font-semibold">India's Creator-First Platform</span>
          </div>

          {/* Main Headline with Stagger Animation */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            <span 
              className="block text-white"
              style={{
                animation: 'fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both',
                transform: 'translateZ(0)'
              }}
            >
              Where Creators Turn
            </span>
            <span 
              className="block text-[#FFE500] relative"
              style={{
                animation: 'fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s both',
                transform: 'translateZ(0)'
              }}
            >
              Passion Into Progress
              {/* Text shimmer effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></span>
            </span>
          </h1>

          {/* Subtext */}
          <p 
            className="text-lg sm:text-xl lg:text-2xl text-[#B8B8B8] max-w-3xl mx-auto mb-12 leading-relaxed"
            style={{
              animation: 'fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s both'
            }}
          >
            Helping creators collaborate with brands, grow influence, and build sustainable careers in the creator economy.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{
              animation: 'fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.8s both'
            }}
          >
            <a
              href="#join"
              className="group relative bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center btn-hover-lift"
            >
              <span className="relative z-10">Get Started</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFE500] via-[#FFD700] to-[#FFE500] bg-[length:200%_100%] animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="relative border-2 border-[#FFE500] text-[#FFE500] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFE500] hover:text-[#0a0a0a] transition-all duration-300 w-full sm:w-auto text-center overflow-hidden group"
            >
              <span className="relative z-10">Chat with Us</span>
              {/* Border glow effect */}
              <div className="absolute inset-0 bg-[#FFE500] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>

        {/* Scroll Indicator with 3D bounce */}
        <div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          style={{
            animation: 'fadeIn 1s cubic-bezier(0.4, 0, 0.2, 1) 1.2s both'
          }}
        >
          <div className="relative">
            <div className="w-6 h-10 border-2 border-[#FFE500]/50 rounded-full flex items-start justify-center p-2 hover:border-[#FFE500] transition-colors duration-300 cursor-pointer group">
              <div className="w-1.5 h-3 bg-[#FFE500] rounded-full animate-bounce group-hover:bg-[#FFD700]"></div>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-[#FFE500] opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
