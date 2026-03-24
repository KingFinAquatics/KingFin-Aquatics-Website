import React from 'react';
import { motion } from 'motion/react';
import { 
  Droplets, 
  Fish, 
  Leaf, 
  Settings, 
  Calculator, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  PhoneCall 
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-ocean-900/95 backdrop-blur-md border-b border-ocean-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Droplets className="h-8 w-8 text-aqua-400" />
              <span className="text-2xl font-serif font-bold text-white tracking-wide">
                KingFin <span className="text-aqua-400">Aquatics</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-slate-300 hover:text-aqua-400 transition-colors text-sm font-medium uppercase tracking-wider">Custom Builds</a>
              <a href="#" className="text-slate-300 hover:text-aqua-400 transition-colors text-sm font-medium uppercase tracking-wider">Livestock</a>
              <a href="#" className="text-slate-300 hover:text-aqua-400 transition-colors text-sm font-medium uppercase tracking-wider">Equipment</a>
              <a href="#" className="text-slate-300 hover:text-aqua-400 transition-colors text-sm font-medium uppercase tracking-wider">Tools</a>
            </div>
            <div className="hidden md:flex">
              <button className="bg-gold-400 hover:bg-gold-500 text-ocean-900 px-6 py-2.5 rounded-sm font-semibold transition-colors flex items-center gap-2">
                Get a Quote <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-ocean-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524704654690-b56c05c78a00?q=80&w=2938&auto=format&fit=crop" 
            alt="Premium Planted Aquarium" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-900 via-ocean-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-aqua-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
              Elevate Your Aquatic Experience
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Masterpiece Aquariums, <br />
              <span className="italic text-slate-300 font-light">Engineered for Life.</span>
            </h1>
            <p className="mt-4 text-xl text-slate-300 max-w-3xl mx-auto font-light mb-10">
              From high-end custom builds to rare freshwater exotics. We provide the expertise, livestock, and tools to build your perfect underwater ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-aqua-400 hover:bg-aqua-500 text-ocean-900 px-8 py-4 rounded-sm font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]">
                Start Your Custom Build
              </button>
              <button className="bg-transparent border border-slate-400 text-white hover:bg-white/10 px-8 py-4 rounded-sm font-semibold text-lg transition-colors">
                Shop Rare Livestock
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-ocean-800 border-y border-ocean-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center justify-center gap-2">
              <ShieldCheck className="h-6 w-6 text-gold-400" />
              <span className="text-slate-300 text-sm font-medium">100% Live Arrival Guarantee</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <Star className="h-6 w-6 text-gold-400" />
              <span className="text-slate-300 text-sm font-medium">5-Star Rated Experts</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <Truck className="h-6 w-6 text-gold-400" />
              <span className="text-slate-300 text-sm font-medium">Next-Day UK Shipping</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <PhoneCall className="h-6 w-6 text-gold-400" />
              <span className="text-slate-300 text-sm font-medium">Lifetime Build Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-ocean-900 mb-4">Everything for the Discerning Aquarist</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We don't just sell products; we engineer ecosystems. Discover our core offerings designed for success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-sm mb-6">
                <img src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=1000&auto=format&fit=crop" alt="Custom Aquariums" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <Droplets className="h-8 w-8 text-aqua-400 mb-3" />
                  <h3 className="text-2xl font-serif font-bold text-white">Custom Builds</h3>
                </div>
              </div>
              <p className="text-slate-600 mb-4">Bespoke residential and commercial aquariums, designed, installed, and maintained by professionals.</p>
              <span className="text-ocean-900 font-semibold flex items-center gap-1 group-hover:text-aqua-500 transition-colors">Explore Builds <ChevronRight className="h-4 w-4" /></span>
            </div>

            {/* Service 2 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-sm mb-6">
                <img src="https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?q=80&w=1000&auto=format&fit=crop" alt="Rare Fish" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <Fish className="h-8 w-8 text-aqua-400 mb-3" />
                  <h3 className="text-2xl font-serif font-bold text-white">Premium Livestock</h3>
                </div>
              </div>
              <p className="text-slate-600 mb-4">Quarantined, healthy freshwater fish ranging from community favorites to rare, exotic imports.</p>
              <span className="text-ocean-900 font-semibold flex items-center gap-1 group-hover:text-aqua-500 transition-colors">Shop Fish <ChevronRight className="h-4 w-4" /></span>
            </div>

            {/* Service 3 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-sm mb-6">
                <img src="https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=1000&auto=format&fit=crop" alt="Aquatic Plants" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <Leaf className="h-8 w-8 text-aqua-400 mb-3" />
                  <h3 className="text-2xl font-serif font-bold text-white">Aquatic Plants</h3>
                </div>
              </div>
              <p className="text-slate-600 mb-4">Lush, algae-free aquatic plants for aquascaping, from easy-care epiphytes to demanding carpeting species.</p>
              <span className="text-ocean-900 font-semibold flex items-center gap-1 group-hover:text-aqua-500 transition-colors">Shop Plants <ChevronRight className="h-4 w-4" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section (Conversion Magnet) */}
      <section className="py-24 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-100 text-ocean-900 text-sm font-semibold mb-6">
                <Calculator className="h-4 w-4" /> Free Resources
              </div>
              <h2 className="text-4xl font-serif font-bold text-ocean-900 mb-6">Take the Guesswork Out of Fishkeeping</h2>
              <p className="text-lg text-slate-600 mb-8">
                Use our suite of professional aquarium calculators to ensure your ecosystem thrives. Calculate exact volumes, required heating, safe stocking levels, and optimal filtration.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="bg-aqua-50 p-2 rounded-sm text-aqua-500">
                    <Droplets className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-ocean-900">Volume Calculator</h4>
                    <p className="text-sm text-slate-500">Exact liters/gallons</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="bg-aqua-50 p-2 rounded-sm text-aqua-500">
                    <Fish className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-ocean-900">Stocking Calculator</h4>
                    <p className="text-sm text-slate-500">Safe bioload limits</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="bg-aqua-50 p-2 rounded-sm text-aqua-500">
                    <Settings className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-ocean-900">Filter Calculator</h4>
                    <p className="text-sm text-slate-500">Required turnover rate</p>
                  </div>
                </div>
              </div>
              
              <button className="bg-ocean-900 hover:bg-ocean-800 text-white px-8 py-4 rounded-sm font-semibold transition-colors flex items-center gap-2">
                Access Free Tools <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 rounded-xl shadow-2xl border border-slate-100 relative">
                <div className="absolute -top-4 -right-4 bg-gold-400 text-ocean-900 font-bold px-4 py-1 rounded-sm shadow-lg transform rotate-3">
                  Most Popular
                </div>
                <h3 className="text-2xl font-serif font-bold text-ocean-900 mb-6 border-b pb-4">Tank Volume Calculator</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Length (cm)</label>
                      <input type="text" placeholder="120" className="w-full border border-slate-300 rounded-sm px-3 py-2 bg-slate-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Width (cm)</label>
                      <input type="text" placeholder="45" className="w-full border border-slate-300 rounded-sm px-3 py-2 bg-slate-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Height (cm)</label>
                      <input type="text" placeholder="45" className="w-full border border-slate-300 rounded-sm px-3 py-2 bg-slate-50" readOnly />
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-ocean-50 rounded-sm border border-ocean-100">
                    <div className="flex justify-between items-center">
                      <span className="text-ocean-800 font-medium">Estimated Volume:</span>
                      <span className="text-3xl font-bold text-ocean-900">243 <span className="text-lg text-ocean-600">Liters</span></span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-slate-200 text-slate-500 py-3 rounded-sm font-semibold mt-4 cursor-not-allowed">
                    Interactive Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-ocean-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-aqua-500 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-gold-500 rounded-full blur-[120px] opacity-10"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Ready to Build Your Dream Tank?</h2>
          <p className="text-xl text-slate-300 mb-10 font-light">Join thousands of successful aquarists who trust KingFin Aquatics for their livestock, equipment, and custom builds.</p>
          
          <form className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-aqua-400 text-ocean-900"
            />
            <button type="button" className="bg-gold-400 hover:bg-gold-500 text-ocean-900 px-8 py-4 rounded-sm font-bold text-lg transition-colors whitespace-nowrap">
              Get Free Consultation
            </button>
          </form>
          <p className="text-slate-400 text-sm mt-4">Plus, get our free "Ultimate Aquascaping Guide" PDF instantly.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ocean-950 text-slate-400 py-12 border-t border-ocean-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Droplets className="h-6 w-6 text-aqua-400" />
              <span className="text-xl font-serif font-bold text-white tracking-wide">
                KingFin <span className="text-aqua-400">Aquatics</span>
              </span>
            </div>
            <p className="text-sm">Premium custom aquariums, rare freshwater fish, and professional tools for the modern aquarist.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Freshwater Fish</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Aquatic Plants</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Equipment</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Hardscape</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Aquarium Calculators</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Care Guides</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Community Forum</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-aqua-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Custom Builds</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-aqua-400 transition-colors">Shipping Policy</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
