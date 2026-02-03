import React from 'react';
import { Users, Briefcase, ArrowRight } from 'lucide-react';

const AudienceSplit = () => {
  const audiences = [
    {
      icon: Users,
      title: 'For Creators',
      description: 'Turn your passion into a sustainable career. Connect with brands, grow your audience, and earn transparently.',
      bgColor: 'from-[#9D4EDD]/20 to-[#9D4EDD]/5',
      borderColor: 'border-[#9D4EDD]/30',
      iconColor: 'text-[#9D4EDD]',
      href: '#creators'
    },
    {
      icon: Briefcase,
      title: 'For Brands',
      description: 'Access curated creators, run authentic campaigns, and achieve measurable results with transparent collaboration.',
      bgColor: 'from-[#FF6B6B]/20 to-[#FF6B6B]/5',
      borderColor: 'border-[#FF6B6B]/30',
      iconColor: 'text-[#FF6B6B]',
      href: '#brands'
    }
  ];

  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <a
                key={index}
                href={audience.href}
                className={`group relative overflow-hidden bg-gradient-to-br ${audience.bgColor} border ${audience.borderColor} rounded-3xl p-8 hover:scale-105 transition-all duration-300 cursor-pointer`}
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1a1a1a] ${audience.iconColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#FFE500] transition-colors">
                  {audience.title}
                </h3>

                {/* Description */}
                <p className="text-[#B8B8B8] text-lg mb-6 leading-relaxed">
                  {audience.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center text-[#FFE500] font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="mr-2">Explore</span>
                  <ArrowRight size={20} />
                </div>

                {/* Decorative Element */}
                <div className={`absolute -bottom-10 -right-10 w-40 h-40 ${audience.iconColor} opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500`}></div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AudienceSplit;
