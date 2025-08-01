import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 gradient-dark-luxury relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-8 lg:px-12 text-center relative z-10">
        <div className="animate-gentle-fade">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-6 leading-tight">
            Ready to Create Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500 mt-2">
              Perfect Event?
            </span>
          </h2>
          
          <div className="w-24 h-px bg-yellow-400 mx-auto mb-8"></div>
          
          <p className="text-lg text-gray-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Let our expert team transform your vision into an extraordinary experience. 
            Schedule a private consultation and discover why Imperial ONE is Bucharest's 
            premier event destination.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group gradient-gold-subtle text-black px-10 py-4 font-medium tracking-wide text-sm uppercase transition-all duration-500 btn-luxury shadow-luxury hover:shadow-luxury-hover flex items-center gap-3">
              Schedule Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-500" size={16} />
            </button>
            
            <button className="group bg-transparent border border-white/30 text-white px-10 py-4 font-medium tracking-wide text-sm uppercase hover:bg-white/5 hover:border-white/50 transition-all duration-500 btn-luxury flex items-center gap-3">
              <Phone size={16} />
              Call Now
            </button>
          </div>

          {/* Subtle stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">500+</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">98%</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">4</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Premium Venues</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;