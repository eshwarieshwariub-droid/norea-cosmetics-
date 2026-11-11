import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8E8E8] py-12 px-6 lg:px-20 text-xs text-[#2E2E2E]/70">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h5 className="font-bold text-[#2E2E2E] mb-3 uppercase tracking-wider">Support</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-[#D97C8D]">Shipping</a></li>
            <li><a href="#" className="hover:text-[#D97C8D]">Returns</a></li>
            <li><a href="#" className="hover:text-[#D97C8D]">FAQs</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-[#2E2E2E] mb-3 uppercase tracking-wider">Connect</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-[#D97C8D]">Instagram</a></li>
            <li><a href="#" className="hover:text-[#D97C8D]">YouTube</a></li>
            <li><a href="#" className="hover:text-[#D97C8D]">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-[#2E2E2E] mb-3 uppercase tracking-wider">Legal</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-[#D97C8D]">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#D97C8D]">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-[#2E2E2E] mb-3 uppercase tracking-wider">NORYAE</h5>
          <p className="leading-relaxed">Clean, science-backed formulas designed for every skin type and tone.</p>
        </div>
      </div>
      <div className="text-center border-t border-[#E8E8E8] pt-6">
        <p>&copy; {new Date().getFullYear()} NORYAE Cosmetics. All rights reserved.</p>
      </div>
    </footer>
  );
}