import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const CommunityCTA = () => {
  return (
    <section className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg" 
          alt="Abstract Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Main Content */}
        <div className="glass-card rounded-3xl p-12 md:p-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            You Create. <br />
            <span className="text-[#FFE500]">We Help You Grow.</span>
          </h2>
          
          <p className="text-xl text-[#B8B8B8] mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of creators who are building their dream careers with brand partnerships that matter.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#join"
              className="group bg-[#FFE500] text-[#0a0a0a] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFE500]/30 hover:-translate-y-1 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Join Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#25D366] text-[#25D366] px-10 py-5 rounded-full font-bold text-lg hover:bg-[#25D366] hover:text-white transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityCTA;
