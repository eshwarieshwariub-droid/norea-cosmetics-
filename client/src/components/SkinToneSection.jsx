import React from 'react';

export default function SkinToneSection() {
  return (
    <section className="py-16 px-6 lg:px-20 bg-[#FAF8F5] text-center">
      <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-3">Every Shade. Every Story.</h2>
      <p className="text-sm text-[#2E2E2E]/70 max-w-xl mx-auto mb-10">
        Our formulas are created to respect every complexion. Psychologically designed to remove exclusion.
      </p>
      
      {/* Continuous Gradient Representation Bar */}
      <div className="max-w-4xl mx-auto h-12 rounded-full shadow-inner border border-[#E8E8E8]" 
           style={{ background: 'linear-gradient(to right, #FDF8F5, #EED7C5, #D2A888, #A47551, #704E32, #3D2817)' }} />
    </section>
  );
}