import React from 'react';
import { howItWorksSteps } from '../data/mockData';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFE500]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#9D4EDD]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How It <span className="text-[#FFE500]">Works</span>
          </h2>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Four simple steps to transform your creative journey
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Lines (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFE500]/30 to-transparent" style={{ width: '85%', margin: '0 7.5%' }}></div>

          {howItWorksSteps.map((step, index) => (
            <div 
              key={index}
              className="relative group reveal-on-scroll"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Step Card */}
              <div 
                className="glass-card rounded-2xl p-8 text-center hover:border-[#FFE500]/30 transition-all duration-300 shadow-md-3d relative"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: 'translateZ(0)'
                }}
                onMouseMove={(e) => {
                  const card = e.currentTarget;
                  const rect = card.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  const centerX = rect.width / 2;
                  const centerY = rect.height / 2;
                  const rotateX = (y - centerY) / 20;
                  const rotateY = (centerX - x) / 20;
                  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) translateZ(25px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) translateZ(0)';
                }}
              >
                {/* Number with enhanced 3D */}
                <div 
                  className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[#FFE500] to-[#FFD700] text-[#0a0a0a] font-bold text-3xl mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-xl relative"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  {step.number}
                  {/* Inner glow */}
                  <div className="absolute inset-0 rounded-full bg-[#FFE500] opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300"></div>
                </div>

                {/* Title */}
                <h3 
                  className="text-2xl font-bold text-white mb-4 group-hover:text-[#FFE500] transition-colors duration-300"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p 
                  className="text-[#B8B8B8] leading-relaxed group-hover:text-[#F5F5F5] transition-colors duration-300"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {step.description}
                </p>

                {/* Progress indicator */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-[#FFE500] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-[#FFE500]/50"></div>
              </div>

              {/* Step Counter Badge */}
              <div className="absolute -top-4 -right-4 w-10 h-10 bg-[#1a1a1a] border-2 border-[#FFE500]/30 rounded-full flex items-center justify-center text-[#FFE500] font-bold text-sm group-hover:scale-125 group-hover:border-[#FFE500] transition-all duration-300 shadow-lg z-10">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal-on-scroll" style={{ animationDelay: '600ms' }}>
          <a
            href="#join"
            className="inline-flex items-center gap-3 bg-[#FFE500] text-[#0a0a0a] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 btn-hover-lift group"
          >
            <span>Start Your Journey Today</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
