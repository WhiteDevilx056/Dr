/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Search, 
  Upload, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronRight, 
  Star,
  Stethoscope,
  Truck,
  PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3",
      isScrolled ? "bg-white shadow-md py-2" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-medical-blue p-1.5 rounded-lg">
            <PlusCircle className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "text-2xl font-bold tracking-tight",
            isScrolled ? "text-medical-blue" : "text-medical-blue"
          )}>
            Dr Pepper <span className="text-medical-green">Pharmacy</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#home" className="hover:text-medical-blue transition-colors">Home</a>
          <a href="#medicines" className="hover:text-medical-blue transition-colors">Medicines</a>
          <a href="#doctors" className="hover:text-medical-blue transition-colors">Doctors</a>
          <a href="#contact" className="hover:text-medical-blue transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="flex items-center gap-2 bg-medical-green text-white px-5 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all medical-shadow">
            <MessageCircle size={18} />
            <span>Order on WhatsApp</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-medical-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#medicines" onClick={() => setIsMobileMenuOpen(false)}>Medicines</a>
            <a href="#doctors" onClick={() => setIsMobileMenuOpen(false)}>Doctors</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            <button className="w-full bg-medical-green text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
              <MessageCircle size={20} />
              Order on WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-medical-blue/5 -skew-x-12 transform translate-x-20 -z-10" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-medical-green/10 text-medical-green px-4 py-1.5 rounded-full text-sm font-bold mb-6">
            <Clock size={16} />
            <span>Open 24/7 • Express Delivery in 30 Mins</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-medical-navy leading-tight mb-6">
            Your Trusted Neighborhood <span className="text-medical-blue">Healthcare Partner.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            Get genuine medicines, expert health advice, and doctor consultations—all under one roof. Licensed, verified, and serving the community for 15+ years.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-medical-blue text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform medical-shadow">
              <ShoppingCart size={20} />
              Order Medicines
            </button>
            <button className="bg-white border-2 border-medical-blue text-medical-blue px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-medical-blue/5 transition-colors">
              <Upload size={20} />
              Upload Prescription
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex text-accent">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="font-semibold text-medical-navy">10,000+ Happy Patients</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden medical-shadow">
            <img 
              src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800" 
              alt="Pharmacy Store" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Trust Card */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl z-20 flex items-center gap-4 max-w-xs">
            <div className="bg-medical-green/20 p-3 rounded-full text-medical-green">
              <ShieldCheck size={32} />
            </div>
            <div>
              <p className="font-bold text-medical-navy">100% Genuine</p>
              <p className="text-xs text-gray-500">All medicines are sourced directly from authorized distributors.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SearchBar = () => {
  return (
    <div className="max-w-4xl mx-auto -mt-8 relative z-30 px-4">
      <div className="bg-white p-4 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search medicines, health products..." 
            className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-medical-blue/20 border border-gray-100"
          />
        </div>
        <button className="w-full md:w-auto bg-medical-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all">
          Search
        </button>
      </div>
    </div>
  );
};

const Categories = () => {
  const categories = [
    { name: 'Diabetes', icon: '🩸', color: 'bg-red-50' },
    { name: 'Heart Care', icon: '❤️', color: 'bg-pink-50' },
    { name: 'Pain Relief', icon: '💊', color: 'bg-blue-50' },
    { name: 'Baby Care', icon: '👶', color: 'bg-orange-50' },
    { name: 'Personal Care', icon: '🧴', color: 'bg-purple-50' },
    { name: 'Vitamins', icon: '🍎', color: 'bg-green-50' },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-medical-navy mb-2">Shop by Category</h2>
            <p className="text-gray-500">Find everything you need for your health</p>
          </div>
          <button className="text-medical-blue font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className={cn("p-6 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all medical-shadow", cat.color)}
            >
              <span className="text-4xl mb-4">{cat.icon}</span>
              <span className="font-bold text-medical-navy">{cat.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const features = [
    { icon: <Truck />, title: 'Fast Delivery', desc: 'Medicines at your doorstep in 30-60 mins.' },
    { icon: <ShieldCheck />, title: 'Verified Store', desc: 'Licensed pharmacy with certified pharmacists.' },
    { icon: <Stethoscope />, title: 'Expert Advice', desc: 'Free consultation for minor health issues.' },
    { icon: <Phone />, title: '24/7 Support', desc: 'We are always here when you need us.' },
  ];

  return (
    <section className="bg-medical-navy py-20 px-4 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="bg-white/10 p-4 rounded-2xl mb-6 text-medical-green">
                {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DoctorBooking = () => {
  return (
    <section id="doctors" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-medical-navy mb-6">Consult Top Doctors <br/><span className="text-medical-blue">Instantly.</span></h2>
          <p className="text-lg text-gray-600 mb-8">
            Skip the waiting room. Book a physical appointment or consult online with our panel of experienced specialists.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              'Available 9 AM - 9 PM daily',
              'Specialists in General Medicine, Pediatrics, & Skin',
              'Affordable consultation fees',
              'Instant prescription generation'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-medium text-medical-navy">
                <div className="bg-medical-blue/10 p-1 rounded-full text-medical-blue">
                  <ChevronRight size={16} />
                </div>
                {item}
              </li>
            ))}
          </ul>

          <button className="bg-medical-blue text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform medical-shadow">
            Book Appointment
          </button>
        </div>

        <div className="bg-medical-bg p-8 rounded-3xl relative">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map(i => (
              <div key={i} className="bg-white p-4 rounded-2xl shadow-sm">
                <img 
                  src={`https://picsum.photos/seed/doc${i}/300/300`} 
                  alt="Doctor" 
                  className="w-full h-40 object-cover rounded-xl mb-4"
                  referrerPolicy="no-referrer"
                />
                <p className="font-bold text-medical-navy">Dr. Sarah Johnson</p>
                <p className="text-xs text-gray-500 mb-2">General Physician • 12 yrs exp</p>
                <div className="flex items-center justify-between">
                  <span className="text-medical-green text-xs font-bold">Available Today</span>
                  <button className="text-medical-blue text-xs font-bold underline">Book</button>
                </div>
              </div>
            ))}
          </div>
          {/* Stats Overlay */}
          <div className="absolute -top-4 -right-4 bg-medical-green text-white p-4 rounded-2xl shadow-lg">
            <p className="text-2xl font-bold">15+</p>
            <p className="text-[10px] uppercase tracking-wider font-bold">Specialists</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-medical-navy mb-4">What Our Patients Say</h2>
          <p className="text-gray-500">Real stories from people who trust Dr Pepper Pharmacy</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Rahul Sharma", text: "The fastest medicine delivery I've ever experienced. Ordered at 9 PM and got it by 9:30 PM!", rating: 5 },
            { name: "Priya Patel", text: "The pharmacists are very knowledgeable. They helped me understand my prescription clearly.", rating: 5 },
            { name: "Amit Verma", text: "Very convenient to order on WhatsApp. No complicated apps, just send a photo of the prescription.", rating: 4 }
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl medical-shadow relative">
              <div className="flex text-accent mb-4">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-medical-blue/10 flex items-center justify-center font-bold text-medical-blue">
                  {t.name[0]}
                </div>
                <span className="font-bold text-medical-navy">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-20 pb-10 px-4 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-medical-blue p-1.5 rounded-lg">
                <PlusCircle className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-medical-blue">
                Dr Pepper
              </span>
            </div>
            <p className="text-gray-500 mb-6">
              Your trusted neighborhood pharmacy providing genuine medicines and expert healthcare services for over 15 years.
            </p>
            <div className="flex gap-4">
              {/* Social icons placeholder */}
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-medical-blue hover:text-white transition-all cursor-pointer">
                <Phone size={18} />
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-medical-blue hover:text-white transition-all cursor-pointer">
                <MessageCircle size={18} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-medical-navy mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-medical-blue transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Order Medicines</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Doctor Consultation</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Health Blogs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-medical-navy mb-6">Services</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-medical-blue transition-colors">Home Delivery</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Prescription Upload</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Lab Tests</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Emergency Medicine</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-medical-navy mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin className="text-medical-blue shrink-0" size={20} />
                <span>123, Health Street, Medical Square, Mumbai, MH 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-medical-blue shrink-0" size={20} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-medical-blue shrink-0" size={20} />
                <span>WhatsApp: +91 98765 43211</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Dr Pepper Pharmacy. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-medical-blue">Privacy Policy</a>
            <a href="#" className="hover:text-medical-blue">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4 md:hidden">
      <div className="bg-white p-3 rounded-2xl shadow-2xl flex gap-3 border border-gray-100">
        <button className="flex-1 bg-medical-blue text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
          <Phone size={18} />
          Call Now
        </button>
        <button className="flex-1 bg-medical-green text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
          <MessageCircle size={18} />
          WhatsApp
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SearchBar />
      
      {/* Trust Badges Bar */}
      <div className="max-w-7xl mx-auto px-4 py-12 border-b border-gray-100">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-bold text-xl">
            <ShieldCheck className="text-medical-blue" />
            GOVT LICENSED
          </div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <Stethoscope className="text-medical-blue" />
            VERIFIED DOCTORS
          </div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <Truck className="text-medical-blue" />
            EXPRESS DELIVERY
          </div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <PlusCircle className="text-medical-blue" />
            ISO CERTIFIED
          </div>
        </div>
      </div>

      <Categories />
      <TrustSection />
      <DoctorBooking />
      
      {/* Prescription Upload Banner */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-medical-blue to-blue-700 rounded-[2.5rem] p-8 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10 md:w-2/3">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Can't find your medicine? <br/>Just upload your prescription.</h2>
            <p className="text-blue-100 text-lg mb-10">
              Our pharmacists will review it and call you back within 10 minutes to confirm your order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-medical-blue px-10 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors">
                <Upload size={20} />
                Upload Now
              </button>
              <button className="bg-medical-green text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all">
                <MessageCircle size={20} />
                Send on WhatsApp
              </button>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 hidden md:block">
            <PlusCircle size={400} className="translate-x-20 -translate-y-20" />
          </div>
        </div>
      </section>

      <Testimonials />
      
      {/* Map Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-medical-navy mb-6">Visit Our Store</h2>
              <p className="text-gray-600 mb-8">
                We are located in the heart of Mumbai. Come visit us for personalized health advice and a wide range of medical products.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-medical-blue/10 p-3 rounded-xl text-medical-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-medical-navy">Main Branch</p>
                    <p className="text-gray-500">123, Health Street, Medical Square, Mumbai</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-medical-blue/10 p-3 rounded-xl text-medical-blue">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-medical-navy">Store Timing</p>
                    <p className="text-gray-500">Open 24 Hours • 7 Days a Week</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[400px] rounded-3xl overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center text-gray-400 italic">
              {/* Google Maps Embed Placeholder */}
              <div className="text-center p-8">
                <MapPin size={48} className="mx-auto mb-4 opacity-20" />
                <p>Interactive Google Maps Embed would be here</p>
                <p className="text-xs mt-2">Optimized for Local SEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
    </div>
  );
}
