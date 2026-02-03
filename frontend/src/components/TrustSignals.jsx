import React from 'react';
import { trustSignals } from '../data/mockData';

const TrustSignals = () => {
  const signals = [
    { label: 'Active Creators', value: trustSignals.creators },
    { label: 'Brand Partners', value: trustSignals.brands },
    { label: 'Successful Campaigns', value: trustSignals.campaigns },
  ];

  return (
    <section className="py-20 bg-[#1a1a1a]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {signals.map((signal, index) => (
            <div 
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="text-5xl md:text-6xl font-bold text-[#FFE500] mb-2 group-hover:text-[#FFD700] transition-colors">
                {signal.value}
              </div>
              <div className="text-lg text-[#B8B8B8] font-medium">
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
