import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Github, Linkedin, Twitter, CheckCircle, Loader2 } from 'lucide-react';
import GlitchText from '@/components/effects/GlitchText';
import MovingSquares from '@/components/effects/MovingSquares';
import HoverGlitch from '@/components/effects/HoverGlitch';
import ScrollGlitchTrigger from '@/components/effects/ScrollGlitchTrigger';
import EmotionalColorZone from '@/components/effects/EmotionalColorZone';
import GeometricGlitch from '@/components/effects/GeometricGlitch';
import ScreenTear from '@/components/effects/ScreenTear';
import NeonButton from '@/components/common/NeonButton';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: Github, url: '#', color: '#00F0FF' },
  { name: 'LinkedIn', icon: Linkedin, url: '#', color: '#FF006E' },
  { name: 'Twitter', icon: Twitter, url: '#', color: '#FFEA00' }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [triggerGlitch, setTriggerGlitch] = useState(false);
  const [triggerTear, setTriggerTear] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setTriggerGlitch(true);
      setTimeout(() => setTriggerGlitch(false), 300);

      if (Math.random() > 0.5) {
        setTimeout(() => {
          setTriggerTear(true);
          setTimeout(() => setTriggerTear(false), 200);
        }, 350);
      }

      if (Math.random() > 0.6) {
        setTimeout(() => {
          setTriggerGlitch(true);
          setTimeout(() => setTriggerGlitch(false), 250);
        }, 800);
      }
    }, 5000 + Math.random() * 4000);

    return () => clearInterval(glitchInterval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      {/* Glitching Background */}
      <MovingSquares scrollY={scrollY} />
      <GeometricGlitch trigger={triggerGlitch} intensity="high" position="center" />
      <ScreenTear trigger={triggerTear} />

      {/* Header */}
      <EmotionalColorZone emotion="intense" intensity="low">
        <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollGlitchTrigger threshold={0.2}>
            <HoverGlitch intensity="high">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl cursor-pointer"
              >
                <p className="text-fuchsia-400 font-mono text-sm tracking-widest mb-4">GET IN TOUCH</p>
                <h1 className="text-5xl md:text-7xl font-black mb-6">
                  <GlitchText>LET'S BUILD</GlitchText>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-yellow-400">
                    SOMETHING EPIC
                  </span>
                </h1>
                <p className="text-gray-400 text-lg">
                  Have a project in mind? I'd love to hear about it.
                  Drop me a message and let's create something extraordinary together.
                </p>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Contact Grid */}
      <EmotionalColorZone emotion="energetic" intensity="low">
        <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="relative">
                <label 
                  className={`
                    absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase
                    ${focusedField === 'name' || formData.name ? '-top-6 text-cyan-400' : 'top-4 text-gray-500'}
                  `}
                >
                  Your Name
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-4 text-white focus:border-cyan-400 focus:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <label 
                  className={`
                    absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase
                    ${focusedField === 'email' || formData.email ? '-top-6 text-fuchsia-400' : 'top-4 text-gray-500'}
                  `}
                >
                  Email Address
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-4 text-white focus:border-fuchsia-400 focus:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Subject Input */}
              <div className="relative">
                <label 
                  className={`
                    absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase
                    ${focusedField === 'subject' || formData.subject ? '-top-6 text-yellow-400' : 'top-4 text-gray-500'}
                  `}
                >
                  Subject
                </label>
                <Input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  className="bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-4 text-white focus:border-yellow-400 focus:ring-0 transition-colors"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <label 
                  className={`
                    absolute left-0 transition-all duration-300 font-mono text-xs tracking-widest uppercase
                    ${focusedField === 'message' || formData.message ? '-top-6 text-green-400' : 'top-4 text-gray-500'}
                  `}
                >
                  Your Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={5}
                  className="bg-transparent border-0 border-b-2 border-gray-800 rounded-none px-0 py-4 text-white focus:border-green-400 focus:ring-0 transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center justify-center gap-3 py-4 bg-green-500 text-black font-bold uppercase tracking-wider"
                    >
                      <CheckCircle className="w-5 h-5" />
                      MESSAGE SENT!
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit"
                      type="submit"
                      disabled={isSubmitting}
                      className={`
                        w-full py-4 font-bold uppercase tracking-wider
                        transition-all duration-300
                        ${isSubmitting 
                          ? 'bg-gray-800 text-gray-400' 
                          : 'bg-fuchsia-500 text-black hover:bg-fuchsia-400 hover:shadow-lg hover:shadow-fuchsia-500/50'}
                      `}
                    >
                      <span className="flex items-center justify-center gap-3">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            SENDING...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            SEND MESSAGE
                          </>
                        )}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-12"
          >
            {/* Direct Contact */}
            <div>
              <h3 className="text-sm font-mono tracking-widest text-gray-500 mb-6">
                // DIRECT CONTACT
              </h3>
              <div className="space-y-6">
                <a 
                  href="mailto:hello@milesmorales.dev"
                  className="flex items-center gap-4 group"
                >
                  <div className="p-3 bg-cyan-400/10 border border-cyan-400/30 group-hover:border-cyan-400 transition-colors">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-mono uppercase">Email</p>
                    <p className="text-white group-hover:text-cyan-400 transition-colors">
                      hello@milesmorales.dev
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-fuchsia-400/10 border border-fuchsia-400/30">
                    <MapPin className="w-5 h-5 text-fuchsia-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-mono uppercase">Location</p>
                    <p className="text-white">Brooklyn, New York</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-yellow-400/10 border border-yellow-400/30">
                    <Phone className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-mono uppercase">Phone</p>
                    <p className="text-white">Available on request</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-sm font-mono tracking-widest text-gray-500 mb-6">
                // SOCIAL LINKS
              </h3>
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="group"
                  >
                    <div 
                      className="p-4 bg-[#0A0A0A] border border-gray-800 group-hover:border-current transition-all duration-300"
                      style={{ '--hover-color': social.color }}
                    >
                      <social.icon 
                        className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors"
                        style={{ color: 'inherit' }}
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="p-6 bg-[#0A0A0A] border border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-green-400 font-mono text-sm uppercase tracking-wider">
                  Available for work
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Currently accepting new projects. Let's discuss how we can work together.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Map / Visual Element */}
      <EmotionalColorZone emotion="bold" intensity="low">
        <section className="relative h-64 md:h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600&q=80)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        {/* Overlay Grid */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-cyan-400 font-mono text-sm tracking-widest mb-2">
              BASED IN
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              BROOKLYN, NY
            </h2>
          </motion.div>
        </div>
      </section>
      </EmotionalColorZone>
    </div>
  );
}