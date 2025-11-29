const UnifiedPlatform = () => {
  return (
    <section id="unified-platform" className="py-12 sm:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl sm:text-6xl font-black mb-6 leading-tight">
              WhatsApp at the core.
              <br />
              Conversations everywhere.
            </h2>
            <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed">
              Start with WhatsApp and naturally extend to every channel your customers love. Manage website chat, Instagram, Facebook, SMS, calls and other social channels from one unified inbox.
            </p>
          </div>

          {/* Right Column - Channel Visualization */}
          <div className="relative flex items-center justify-center mt-8 lg:mt-0 scale-75 sm:scale-100 transform-gpu">
            {/* Central WhatsApp Circle */}
            <div className="relative z-10">
              {/* Outer glow ring */}
              <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-br from-[#00D9A3]/20 to-[#25D366]/10 blur-2xl"></div>

              {/* Main circle */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-[#00D9A3]/30 to-[#25D366]/20 flex items-center justify-center">
                <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#00D9A3]/40 to-[#25D366]/30 flex items-center justify-center">
                  {/* WhatsApp Icon */}
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl">
                    <svg viewBox="0 0 24 24" className="w-12 h-12 sm:w-20 sm:h-20 text-white fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbiting Channel Icons */}
            {/* Phone Icon - Top Left */}
            <div className="absolute top-8 left-12 animate-float">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                </svg>
              </div>
            </div>

            {/* Facebook - Left */}
            <div className="absolute top-1/3 -left-4 animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1877F2] flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
            </div>

            {/* RCS - Bottom Left */}
            <div className="absolute bottom-12 left-20 animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#4285F4] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xs sm:text-sm">RCS</span>
              </div>
            </div>

            {/* Instagram - Bottom Right */}
            <div className="absolute bottom-4 right-8 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
            </div>

            {/* Messenger - Top Right */}
            <div className="absolute top-16 right-4 animate-float" style={{ animationDelay: '2s' }}>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#00B2FF] to-[#006AFF] flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current">
                  <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.912 1.446 5.51 3.71 7.207V22l3.411-1.871c.91.253 1.876.387 2.879.387 5.523 0 10-4.145 10-9.243C22 6.145 17.523 2 12 2zm.993 12.416l-2.556-2.728-4.99 2.728 5.49-5.832 2.62 2.728 4.926-2.728-5.49 5.832z" />
                </svg>
              </div>
            </div>

            {/* Google Ads - Top */}
            <div className="absolute -top-4 right-32 animate-float" style={{ animationDelay: '2.5s' }}>
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10">
                  <path fill="#4285F4" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  <text x="16" y="9" fontSize="5" fill="#EA4335" fontWeight="bold">Ads</text>
                </svg>
              </div>
            </div>

            {/* Meta Ads - Right Top */}
            <div className="absolute top-4 -right-8 animate-float" style={{ animationDelay: '3s' }}>
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0081FB] flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 13l-1.5-4-1.5 4h-2l-2-6h2l1 3.5L13 9h2l1.5 4.5L17 9h2l-2 6h-1.5z" />
                </svg>
                <div className="absolute -bottom-1 -right-1 bg-white rounded px-1">
                  <span className="text-[6px] sm:text-[8px] font-bold text-[#0081FB]">Ads</span>
                </div>
              </div>
            </div>

            {/* Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.1 }}>
              <circle cx="50%" cy="50%" r="180" fill="none" stroke="#00D9A3" strokeWidth="2" strokeDasharray="4 4" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedPlatform;
