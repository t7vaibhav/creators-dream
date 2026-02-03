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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {howItWorksSteps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Connection Line (Desktop) */}
              {index < howItWorksSteps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-[#FFE500] to-transparent -z-10"></div>
              )}

              {/* Step Card */}
              <div className="glass-card rounded-2xl p-8 text-center hover:border-[#FFE500]/30 transition-all duration-300 card-hover">
                {/* Number */}
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[#FFE500] to-[#FFD700] text-[#0a0a0a] font-bold text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FFE500] transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[#B8B8B8] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#join"
            className="inline-block bg-[#FFE500] text-[#0a0a0a] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFE500]/30 hover:-translate-y-1"
          >
            Start Your Journey Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
