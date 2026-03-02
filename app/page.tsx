export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100">

      {/* ===== TOP: Header + Stepper ===== */}
      <div className="bg-[#1a237e]">

        {/* Header */}
        <header className="flex items-center justify-between px-4 sm:px-10 py-5">
          <button className="flex items-center gap-2 text-white text-sm hover:opacity-80 transition-opacity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
            </svg>
            Go Back
          </button>

          <h1 className="text-white text-2xl font-extrabold tracking-[0.25em] select-none">
            2019
          </h1>

          <button className="text-white hover:opacity-80 transition-opacity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </header>

        {/* Stepper */}
        <nav className="px-4 sm:px-10 pb-5 max-w-5xl mx-auto w-full">
          <div className="bg-[#2a3490] rounded-xl px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">

              {/* Step 1 — completed */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="text-white text-sm font-semibold whitespace-nowrap">Personal details</span>
              </div>

              <div className="h-px bg-white/40 w-8 sm:w-12 shrink-0"></div>

              {/* Step 2 — active */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#1a237e] border-2 border-white flex items-center justify-center shrink-0">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <span className="text-white text-sm font-bold whitespace-nowrap">Order details</span>
              </div>

              <div className="h-px bg-white/40 w-8 sm:w-12 shrink-0"></div>

              {/* Step 3 */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#1e2a8a] border border-white/30 flex items-center justify-center shrink-0">
                  <span className="text-white/80 text-sm font-medium">3</span>
                </div>
                <span className="text-white/80 text-sm whitespace-nowrap">Payment</span>
              </div>

              <div className="h-px bg-white/40 w-8 sm:w-12 shrink-0"></div>

              {/* Step 4 */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#1e2a8a] border border-white/30 flex items-center justify-center shrink-0">
                  <span className="text-white/80 text-sm font-medium">4</span>
                </div>
                <span className="text-white/80 text-sm whitespace-nowrap">Confirmation</span>
              </div>
            </div>

            <button className="items-center gap-2 text-white/80 text-sm hover:text-white transition-colors hidden md:flex shrink-0 ml-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
              </svg>
              Previous step
            </button>
          </div>
        </nav>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Left: Order Items */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-5 sm:p-6">

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-gray-800">Order items</h2>
              <button className="flex items-center gap-1 text-[#1a237e] text-xs hover:underline">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Edit shopping cart
              </button>
            </div>

            {/* Product 1 */}
            <div className="flex items-center gap-3 sm:gap-4 py-4 border-b border-gray-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl shrink-0 overflow-hidden">
                <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background: turquoise/teal */}
                  <rect width="64" height="64" fill="#5ecfcf"/>
                  {/* Diagonal dark navy overlay — bottom-right triangle */}
                  <polygon points="0,64 64,20 64,64" fill="#1a237e"/>
                  {/* Phone case outline */}
                  <rect x="14" y="8" width="36" height="48" rx="5" fill="none" stroke="white" strokeWidth="2.5" strokeOpacity="0.9"/>
                  {/* Camera hole */}
                  <circle cx="32" cy="14" r="3" fill="white" fillOpacity="0.7"/>
                  {/* Home button */}
                  <circle cx="32" cy="51" r="4" fill="none" stroke="white" strokeWidth="2" strokeOpacity="0.7"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">Silicone Case for iPhone 7</p>
                <p className="text-gray-400 text-xs mt-0.5">Product color: Midnight Blue, Turquoise Blue</p>
                <p className="text-gray-400 text-xs">Quantity: 2 items</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-gray-800 text-sm">&euro; 36.40</p>
                <p className="text-gray-400 text-xs">&euro; 18.20 per item</p>
              </div>
            </div>

            {/* Product 2 */}
            <div className="flex items-center gap-3 sm:gap-4 py-4 border-b border-gray-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl shrink-0 bg-gray-900 flex items-center justify-center overflow-hidden">
                <svg width="40" height="52" viewBox="0 0 40 52" fill="none">
                  <rect x="2" y="2" width="36" height="48" rx="4" fill="#1f2937" stroke="#374151" strokeWidth="1.5"/>
                  <rect x="6" y="6" width="28" height="40" rx="2" fill="#111827"/>
                  <polygon points="20,14 26,26 22,26 24,38 14,24 18,24" fill="#3b82f6"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">Tempered glass for Iphone</p>
                <p className="text-gray-400 text-xs mt-0.5">Size: Iphone 7, Iphone 8</p>
                <p className="text-gray-400 text-xs">Quantity: 4 items</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-gray-800 text-sm">&euro; 20.00</p>
                <p className="text-gray-400 text-xs">&euro; 5.00 per item</p>
              </div>
            </div>

            {/* Product 3 */}
            <div className="flex items-center gap-3 sm:gap-4 py-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl shrink-0 bg-gray-900 flex items-center justify-center overflow-hidden">
                <svg width="40" height="52" viewBox="0 0 40 52" fill="none">
                  <rect x="2" y="2" width="36" height="48" rx="4" fill="#1f2937" stroke="#374151" strokeWidth="1.5"/>
                  <rect x="6" y="6" width="28" height="40" rx="2" fill="#111827"/>
                  <polygon points="20,14 26,26 22,26 24,38 14,24 18,24" fill="#3b82f6"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">Tempered glass for Iphone</p>
                <p className="text-gray-400 text-xs mt-0.5">Size: Iphone 7, Iphone 8</p>
                <p className="text-gray-400 text-xs">Quantity: 4 items</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-gray-800 text-sm">&euro; 20.00</p>
                <p className="text-gray-400 text-xs">&euro; 5.00 per item</p>
              </div>
            </div>

            {/* Discount */}
            <div className="mt-4 pt-4 border-t border-gray-100 text-center">
              <button className="text-[#1a237e] text-sm hover:underline">
                Have discount code? Click to enter it.
              </button>
            </div>
          </div>

          {/* Right: Summary + Delivery + Button */}
          <div className="flex flex-col gap-4">

            {/* Summary card */}
            <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
              <h2 className="text-base font-bold text-gray-800 mb-1">Summary</h2>
              <p className="text-gray-400 text-xs mb-5 leading-relaxed">
                The total cost consist of the tax, insurance and the delivery charge.
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Subtotal</span>
                  <span className="text-gray-800 text-sm font-medium">&euro; 56.40</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Delivery</span>
                  <span className="text-green-500 text-sm font-bold">FREE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Tax</span>
                  <span className="text-gray-800 text-sm font-medium">&euro; 11.84</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Insurance</span>
                  <span className="text-gray-800 text-sm font-medium">&euro; 7.00</span>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-5 pt-4 flex justify-between items-center">
                <span className="font-extrabold text-gray-800 text-sm tracking-wide">TOTAL:</span>
                <span className="font-extrabold text-gray-800 text-sm">&euro; 75.24</span>
              </div>
            </div>

            {/* Delivery row */}
            <div className="bg-white rounded-2xl shadow-sm px-5 py-4 flex items-center justify-between">
              <span className="font-semibold text-gray-800 text-sm">Delivery</span>
              <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>

            {/* Next step */}
            <button className="w-full bg-[#1a237e] hover:bg-[#151c6e] transition-colors text-white py-4 rounded-2xl font-semibold text-sm tracking-wide">
              Next step
            </button>
          </div>

        </div>
      </main>

      {/* Diagonal striped divider — centered like content */}
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6">
        <div style={{height: '14px', background: 'repeating-linear-gradient(-45deg, #cbd5e1 0px, #cbd5e1 1px, transparent 1px, transparent 9px)'}}></div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="py-10 sm:py-14 px-4 sm:px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

          <div className="flex flex-col items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <h3 className="font-bold text-gray-800 text-sm">Your information is Safe</h3>
            <p className="text-gray-500 text-xs leading-relaxed max-w-xs sm:max-w-45">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
            <h3 className="font-bold text-gray-800 text-sm">Secure checkout</h3>
            <p className="text-gray-500 text-xs leading-relaxed max-w-xs sm:max-w-45">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/>
              <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
            </svg>
            <h3 className="font-bold text-gray-800 text-sm">24/7 Support</h3>
            <p className="text-gray-500 text-xs leading-relaxed max-w-xs sm:max-w-45">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}