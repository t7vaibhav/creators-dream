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
    <section id="creators" className="section-padding bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                className="group glass-card rounded-2xl p-8 hover:border-[#FFE500]/30 transition-all duration-300 card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#FFE500]/10 text-[#FFE500] mb-6 group-hover:bg-[#FFE500] group-hover:text-[#0a0a0a] transition-all duration-300">
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FFE500] transition-colors">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-[#B8B8B8] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Creator Image Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Join a Community of <span className="text-[#9D4EDD]">Passionate Creators</span>
            </h3>
            <p className="text-lg text-[#B8B8B8] leading-relaxed">
              Connect with like-minded creators, share experiences, and grow together. Our platform is designed to support you at every step of your creator journey.
            </p>
            <a
              href="#join"
              className="inline-block bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold hover:bg-[#FFD700] transition-all duration-300 hover:shadow-lg hover:shadow-[#FFE500]/30 hover:-translate-y-1"
            >
              Start Your Journey
            </a>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1758873269317-51888e824b28" 
              alt="Creators collaborating"
              className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent rounded-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForCreators;
