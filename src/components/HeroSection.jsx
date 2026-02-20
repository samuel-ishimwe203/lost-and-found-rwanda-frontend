import React from 'react';
import { Search, PlusCircle, ShieldCheck, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-secondary-800 py-24 px-6 lg:py-32">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-24 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-700/50 border border-secondary-600 mb-8 backdrop-blur-sm">
            <ShieldCheck className="size-4 text-secondary-300" />
            <span className="text-xs font-bold uppercase tracking-widest text-secondary-100">
              Official Rwandan Item Registry
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1] text-white tracking-tight">
            Find <span className="text-primary-400">Anything</span> Lost <br className="hidden md:block" />
            In Rwanda Faster.
          </h1>

          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-secondary-200 mb-12 leading-relaxed font-light">
            A national digital platform connecting people who lost important
            documents and items with those who found them — safely, securely,
            and with dignity.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full">
            <button
              onClick={() => window.dispatchEvent(new Event("open-search"))}
              className="w-full sm:w-auto bg-primary-500 text-white px-10 py-5 rounded-2xl font-bold hover:bg-primary-600 transition-all shadow-2xl shadow-primary-900/40 active:scale-95 flex items-center justify-center gap-3 group"
            >
              <Search className="size-5 group-hover:scale-110 transition-transform" />
              Search Lost Items
            </button>

            <button
              onClick={() => window.dispatchEvent(new Event("open-login"))}
              className="w-full sm:w-auto bg-white text-secondary-900 px-10 py-5 rounded-2xl font-bold hover:bg-neutral-100 transition-all active:scale-95 flex items-center justify-center gap-3 border-2 border-transparent"
            >
              <PlusCircle className="size-5" />
              Report Found Item
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-secondary-700/50 w-full flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
            <div className="flex items-center gap-2 text-secondary-200">
              <MapPin className="size-5" />
              <span className="text-sm font-medium">Coverage Across Kigali</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-200">
              <ShieldCheck className="size-5" />
              <span className="text-sm font-medium">Verified ID Retrieval</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;