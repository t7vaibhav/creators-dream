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
      glowColor: 'rgba(157, 78, 221, 0.3)',
      href: '#creators'
    },
    {
      icon: Briefcase,
      title: 'For Brands',
      description: 'Access curated creators, run authentic campaigns, and achieve measurable results with transparent collaboration.',
      bgColor: 'from-[#FF6B6B]/20 to-[#FF6B6B]/5',
      borderColor: 'border-[#FF6B6B]/30',
      iconColor: 'text-[#FF6B6B]',
      glowColor: 'rgba(255, 107, 107, 0.3)',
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
                className={`group relative overflow-hidden bg-gradient-to-br ${audience.bgColor} border ${audience.borderColor} rounded-3xl p-8 transition-all duration-300 cursor-pointer card-hover shadow-md-3d`}
                style={{ 
                  transformStyle: 'preserve-3d',
                  animationDelay: `${index * 150}ms`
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
                  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) translateZ(30px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) translateZ(0)';
                }}
              >
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"
                  style={{ background: audience.glowColor }}
                ></div>

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1a1a1a] ${audience.iconColor} mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-md-3d`}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#FFE500] transition-all duration-300"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  {audience.title}
                </h3>

                {/* Description */}
                <p className="text-[#B8B8B8] text-lg mb-6 leading-relaxed group-hover:text-[#F5F5F5] transition-colors duration-300"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {audience.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center text-[#FFE500] font-semibold group-hover:translate-x-3 transition-all duration-300"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <span className="mr-2">Explore</span>
                  <ArrowRight size={20} className="group-hover:scale-110" />
                </div>

                {/* Decorative Element */}
                <div className={`absolute -bottom-10 -right-10 w-40 h-40 ${audience.iconColor} opacity-5 rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AudienceSplit;
