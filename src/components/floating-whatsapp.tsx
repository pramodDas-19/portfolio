"use client";

import { agencyInfo } from "@/data/projects";

export function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/91${agencyInfo.phones[0]}?text=${encodeURIComponent(
    "Hi Pramod & Kalyani, I saw your portfolio and would like to discuss building a website for our business."
  )}`;

  return (
    <aside aria-label="Quick contact" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with D & P Web Studio"
        className="group relative flex items-center gap-3 px-3.5 sm:px-4 py-3 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        {/* Pulsing halo ring */}
        <span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 blur-sm animate-pulse group-hover:opacity-60 transition-opacity"
        />

        {/* WhatsApp Icon */}
        <span className="relative z-10 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
            className="w-6 h-6 shrink-0"
            aria-hidden="true"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.53c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.31" />
          </svg>
        </span>

        {/* Text Label */}
        <span className="relative z-10 flex flex-col leading-tight pr-1">
          <span className="text-[11px] font-medium opacity-90 hidden sm:block">Chat with founders</span>
          <span className="text-xs sm:text-sm font-bold tracking-tight">WhatsApp Us</span>
        </span>

        {/* Online Status Dot */}
        <span className="relative z-10 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
        </span>
      </a>
    </aside>
  );
}
