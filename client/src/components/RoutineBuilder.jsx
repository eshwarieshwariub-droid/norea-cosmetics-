import React from 'react';

export default function RoutineBuilder() {
  return (
    <section id="routine-builder" className="py-16 px-6 lg:px-20 bg-white border-y border-[#E8E8E8]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 justify-between">
        
        {/* Morning Routine Box */}
        <div className="flex-1 bg-[#FAF8F5] p-8 rounded-2xl border border-[#E8E8E8]">
          <h3 className="font-serif text-xl font-bold mb-2 text-[#2E2E2E]">Morning Routine</h3>
          <p className="text-xs text-[#2E2E2E]/60 mb-6">Protects and primes your skin for the day.</p>
          <div className="space-y-3 text-sm font-medium text-[#2E2E2E]">
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">1. Cleanser</div>
            <div className="text-center text-[#D97C8D]">↓</div>
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">2. Serum</div>
            <div className="text-center text-[#D97C8D]">↓</div>
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">3. Moisturizer</div>
            <div className="text-center text-[#D97C8D]">↓</div>
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">4. Sunscreen</div>
          </div>
        </div>

        {/* Night Routine Box */}
        <div className="flex-1 bg-[#FAF8F5] p-8 rounded-2xl border border-[#E8E8E8]">
          <h3 className="font-serif text-xl font-bold mb-2 text-[#2E2E2E]">Night Routine</h3>
          <p className="text-xs text-[#2E2E2E]/60 mb-6">Restores and repairs while you sleep.</p>
          <div className="space-y-3 text-sm font-medium text-[#2E2E2E]">
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">1. Cleanser</div>
            <div className="text-center text-[#D97C8D]">↓</div>
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">2. Treatment</div>
            <div className="text-center text-[#D97C8D]">↓</div>
            <div className="p-3 bg-white rounded-xl border border-[#E8E8E8] text-center">3. Moisturizer</div>
          </div>
        </div>

      </div>
    </section>
  );
}