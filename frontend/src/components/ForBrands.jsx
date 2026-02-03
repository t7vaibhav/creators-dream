import React from 'react';
import { ArrowRight } from 'lucide-react';
import { brandBenefits } from '../data/mockData';

const ForBrands = () => {
  return (
    <section id="brands" className="section-padding bg-[#1a1a1a]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Partner With <span className="text-[#FF6B6B]">Authentic Creators</span>
            </h2>
            <p className="text-xl text-[#B8B8B8] mb-8 leading-relaxed">
              Connect with creators who truly resonate with your brand values and audience. Drive real results through authentic storytelling.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {brandBenefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FF6B6B]/20 flex items-center justify-center mt-0.5 group-hover:bg-[#FF6B6B] transition-colors duration-300">
                    <div className="w-2 h-2 rounded-full bg-[#FF6B6B] group-hover:bg-[#0a0a0a]"></div>
                  </div>
                  <p className="text-[#F5F5F5] text-lg">{benefit}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#FF6B6B] text-white px-8 py-4 rounded-full font-bold hover:bg-[#FF5252] transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B6B]/30 hover:-translate-y-1"
            >
              Let's Collaborate
              <ArrowRight size={20} />
            </a>
          </div>

          {/* Right - Flow Diagram */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Flow Steps */}
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Brand Brief', desc: 'Share your campaign goals' },
                  { step: '02', title: 'Creator Match', desc: 'We find perfect creators' },
                  { step: '03', title: 'Content Creation', desc: 'Authentic storytelling' },
                  { step: '04', title: 'Results', desc: 'Measurable impact' }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-6 glass-card rounded-2xl p-6 hover:border-[#FF6B6B]/30 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-[#FF6B6B]/10 text-[#FF6B6B] flex items-center justify-center font-bold text-2xl">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-[#B8B8B8]">{item.desc}</p>
                    </div>
                    {index < 3 && (
                      <div className="absolute left-8 h-8 w-0.5 bg-[#FF6B6B]/30" style={{ top: `${(index + 1) * 112 - 16}px` }}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForBrands;
