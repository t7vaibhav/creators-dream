import React from 'react';
import { DollarSign, TrendingUp, Shield, CreditCard, Sparkles, Users } from 'lucide-react';
import { creatorBenefits } from '../data/mockData';

const iconMap = {
  DollarSign,
  TrendingUp,
  Shield,
  CreditCard,
  Sparkles,
  Users
};

const ForCreators = () => {
  return (
    <section id="creators" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-[#9D4EDD]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFE500]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Built For <span className="text-[#FFE500]">Creators</span>
          </h2>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Everything you need to turn your creative passion into a thriving career
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creatorBenefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={index}
                className="group glass-card rounded-2xl p-8 hover:border-[#FFE500]/30 transition-all duration-300 shadow-md-3d"
                style={{ 
                  animationDelay: `${index * 100}ms`,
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
                  const rotateX = (y - centerY) / 30;
                  const rotateY = (centerX - x) / 30;
                  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) translateZ(20px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) translateZ(0)';
                }}
              >
                {/* Icon with 3D effect */}
                <div 
                  className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#FFE500]/10 text-[#FFE500] mb-6 group-hover:bg-[#FFE500] group-hover:text-[#0a0a0a] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 
                  className="text-xl font-bold text-white mb-3 group-hover:text-[#FFE500] transition-colors duration-300"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {benefit.title}
                </h3>

                {/* Description */}
                <p 
                  className="text-[#B8B8B8] leading-relaxed group-hover:text-[#F5F5F5] transition-colors duration-300"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {benefit.description}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-[#FFE500]/0 group-hover:bg-[#FFE500]/5 rounded-2xl transition-colors duration-300 -z-10"></div>
              </div>
            );
          })}
        </div>

        {/* Creator Image Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 reveal-on-scroll">
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Join a Community of <span className="text-[#9D4EDD]">Passionate Creators</span>
            </h3>
            <p className="text-lg text-[#B8B8B8] leading-relaxed">
              Connect with like-minded creators, share experiences, and grow together. Our platform is designed to support you at every step of your creator journey.
            </p>
            <a
              href="#join"
              className="inline-block bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold hover:bg-[#FFD700] transition-all duration-300 btn-hover-lift"
            >
              Start Your Journey
            </a>
          </div>
          <div className="relative reveal-on-scroll" style={{ animationDelay: '200ms' }}>
            <div className="relative overflow-hidden rounded-3xl shadow-xl-3d group">
              <img 
                src="https://images.unsplash.com/photo-1758873269317-51888e824b28" 
                alt="Creators collaborating"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute top-6 right-6 bg-[#FFE500] text-[#0a0a0a] px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-float">
                500+ Creators
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForCreators;
