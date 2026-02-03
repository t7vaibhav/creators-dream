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
    <section id="contact" className="section-padding bg-[#1a1a1a]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In <span className="text-[#FFE500]">Touch</span>
          </h2>
          <p className="text-xl text-[#B8B8B8]">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-[#F5F5F5] font-semibold mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-colors"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-[#F5F5F5] font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-colors"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {/* Type Selection */}
          <div className="mb-6">
            <label htmlFor="type" className="block text-[#F5F5F5] font-semibold mb-2">
              I am a
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-colors"
            >
              <option value="creator">Creator</option>
              <option value="brand">Brand</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-[#F5F5F5] font-semibold mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#FFE500]/20 text-white focus:outline-none focus:border-[#FFE500] transition-colors resize-none"
              placeholder="Tell us about your inquiry..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FFE500] text-[#0a0a0a] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFD700] transition-all duration-300 hover:shadow-lg hover:shadow-[#FFE500]/30 hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            Send Message
            <Send size={20} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
