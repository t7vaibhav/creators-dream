import React from 'react';
import { ExternalLink } from 'lucide-react';
import { caseStudies } from '../data/mockData';

const CaseStudies = () => {
  return (
    <section id="case-studies" className="section-padding bg-[#1a1a1a]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Success <span className="text-[#9D4EDD]">Stories</span>
          </h2>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Real creators, real brands, real results
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer card-hover"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={study.creatorImage} 
                  alt={study.creatorName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {/* Brand Logo */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/90 text-[#0a0a0a] font-bold text-sm mb-3">
                  {study.brandLogo}
                </div>

                {/* Creator Name */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFE500] transition-colors">
                  {study.creatorName}
                </h3>

                {/* Category & Result */}
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className="text-[#B8B8B8]">{study.category}</span>
                  <span className="text-[#FFE500] font-bold">{study.result}</span>
                </div>

                {/* Description */}
                <p className="text-[#B8B8B8] text-sm mb-4">
                  {study.description}
                </p>

                {/* View More */}
                <div className="flex items-center text-[#FFE500] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="mr-2">View Case Study</span>
                  <ExternalLink size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="border-2 border-[#9D4EDD] text-[#9D4EDD] px-8 py-4 rounded-full font-bold hover:bg-[#9D4EDD] hover:text-white transition-all duration-300">
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
