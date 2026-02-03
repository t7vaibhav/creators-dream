import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'creator',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', type: 'creator', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section-padding bg-[#1a1a1a]/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#9D4EDD]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#FFE500]/5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In <span className="text-[#FFE500]">Touch</span>
          </h2>
          <p className="text-xl text-[#B8B8B8]">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 md:p-12 shadow-xl-3d reveal-on-scroll" style={{ animationDelay: '200ms' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div className="relative">
              <label 
                htmlFor="name" 
                className={`block text-[#F5F5F5] font-semibold mb-2 transition-colors duration-300 ${focusedField === 'name' ? 'text-[#FFE500]' : ''}`}
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border-2 border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-all duration-300 hover:border-[#FFE500]/40"
                placeholder="John Doe"
              />
              {focusedField === 'name' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FFE500] to-[#FFD700] animate-shimmer"></div>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <label 
                htmlFor="email" 
                className={`block text-[#F5F5F5] font-semibold mb-2 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#FFE500]' : ''}`}
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border-2 border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-all duration-300 hover:border-[#FFE500]/40"
                placeholder="john@example.com"
              />
              {focusedField === 'email' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FFE500] to-[#FFD700] animate-shimmer"></div>
              )}
            </div>
          </div>

          {/* Type Selection */}
          <div className="mb-6 relative">
            <label 
              htmlFor="type" 
              className={`block text-[#F5F5F5] font-semibold mb-2 transition-colors duration-300 ${focusedField === 'type' ? 'text-[#FFE500]' : ''}`}
            >
              I am a
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              onFocus={() => setFocusedField('type')}
              onBlur={() => setFocusedField(null)}
              className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border-2 border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-all duration-300 hover:border-[#FFE500]/40 cursor-pointer"
            >
              <option value="creator">Creator</option>
              <option value="brand">Brand</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="mb-6 relative">
            <label 
              htmlFor="message" 
              className={`block text-[#F5F5F5] font-semibold mb-2 transition-colors duration-300 ${focusedField === 'message' ? 'text-[#FFE500]' : ''}`}
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField(null)}
              required
              rows="5"
              className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border-2 border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-all duration-300 resize-none hover:border-[#FFE500]/40"
              placeholder="Tell us about your inquiry..."
            ></textarea>
            {focusedField === 'message' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FFE500] to-[#FFD700] animate-shimmer"></div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="relative w-full bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group btn-hover-lift"
          >
            <span className="relative z-10">Send Message</span>
            <Send size={20} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFE500] via-[#FFD700] to-[#FFE500] bg-[length:200%_100%] animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
