import React from 'react';

export default function ResultsSection() {
  return (
    <section id="results" className="py-16 px-6 lg:px-20 bg-[#FAF8F5] border-t border-[#E8E8E8]">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-2">Real Results. Real People.</h2>
        <p className="text-sm text-[#2E2E2E]/70">See the difference with consistency. No filters, no unrealistic editing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white p-4 rounded-2xl border border-[#E8E8E8] text-center">
            <div className="h-48 bg-[#FAF8F5] rounded-xl mb-4 flex items-center justify-center border border-[#E8E8E8] text-xs text-[#2E2E2E]/40">
              [Before & After Comparison {item}]
            </div>
            <p className="text-xs font-medium text-[#2E2E2E]">Verified Customer Journey</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button className="border border-[#D97C8D] text-[#D97C8D] hover:bg-[#D97C8D]/10 px-8 py-3 rounded-full text-xs font-medium transition-all">
          View Before & After Archive
        </button>
      </div>
    </section>
  );
}