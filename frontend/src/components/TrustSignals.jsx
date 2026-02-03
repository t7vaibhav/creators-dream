import React from 'react';
import { trustSignals } from '../data/mockData';

const TrustSignals = () => {
  const signals = [
    { label: 'Active Creators', value: trustSignals.creators },
    { label: 'Brand Partners', value: trustSignals.brands },
    { label: 'Successful Campaigns', value: trustSignals.campaigns },
  ];

  return (
    <section className="py-20 bg-[#1a1a1a]/50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#FFE500] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#9D4EDD] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {signals.map((signal, index) => (
            <div 
              key={index}
              className="text-center group cursor-default reveal-on-scroll"
              style={{ 
                animationDelay: `${index * 100}ms`,
                transform: 'translateZ(0)'
              }}
            >
              <div className="relative inline-block">
                <div className="text-5xl md:text-6xl font-bold text-[#FFE500] mb-2 transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFD700]">
                  {signal.value}
                </div>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-[#FFE500] opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-300 -z-10"></div>
              </div>
              <div className="text-lg text-[#B8B8B8] font-medium transition-colors duration-300 group-hover:text-[#F5F5F5]">
                {signal.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
