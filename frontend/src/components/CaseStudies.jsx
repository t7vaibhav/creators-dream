import React from 'react';
import { ExternalLink } from 'lucide-react';
import { caseStudies } from '../data/mockData';

const CaseStudies = () => {
  return (
    <section id="case-studies" className="section-padding bg-[#1a1a1a]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Success <span className="text-[#9D4EDD]">Stories</span>
          </h2>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Real creators, real brands, real results
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-md-3d"
              style={{ 
                transformStyle: 'preserve-3d',
                animationDelay: `${index * 100}ms`,
                transform: 'translateZ(0)'
              }}
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 25;
                const rotateY = (centerX - x) / 25;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) translateZ(20px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) translateZ(0)';
              }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={study.creatorImage} 
                  alt={study.creatorName}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ transform: 'translateZ(10px)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent transition-opacity duration-300"></div>
                
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6" style={{ transform: 'translateZ(15px)' }}>
                {/* Brand Logo */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/90 text-[#0a0a0a] font-bold text-sm mb-3 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {study.brandLogo}
                </div>

                {/* Creator Name */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFE500] transition-colors duration-300">
                  {study.creatorName}
                </h3>

                {/* Category & Result */}
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className="text-[#B8B8B8] group-hover:text-[#F5F5F5] transition-colors duration-300">{study.category}</span>
                  <span className="text-[#FFE500] font-bold px-3 py-1 bg-[#FFE500]/10 rounded-full">{study.result}</span>
                </div>

                {/* Description */}
                <p className="text-[#B8B8B8] text-sm mb-4 group-hover:text-[#F5F5F5] transition-colors duration-300">
                  {study.description}
                </p>

                {/* View More */}
                <div className="flex items-center text-[#FFE500] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                  <span className="mr-2">View Case Study</span>
                  <ExternalLink size={16} />
                </div>
              </div>

              {/* 3D Depth Border */}
              <div className="absolute inset-0 border-2 border-[#FFE500]/0 group-hover:border-[#FFE500]/30 rounded-2xl transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="border-2 border-[#9D4EDD] text-[#9D4EDD] px-8 py-4 rounded-full font-bold hover:bg-[#9D4EDD] hover:text-white transition-all duration-300 btn-hover-lift">
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
