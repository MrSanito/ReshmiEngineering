"use client";
import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { getWhatsAppUrl } from "../lib/contacts";

const WhatsAppButton = () => {
  const { theme, toggleTheme } = useTheme();
  const message = "Hi Reshmi Engineering, I visited your website and have a machining inquiry.";

  const handleClick = () => {
    window.open(getWhatsAppUrl(message), "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3.5">
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="w-12 h-12 flex items-center justify-center bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-lg border border-white/10 dark:border-slate-200 smooth-btn hover:scale-110 active:scale-95"
        aria-label="Toggle Theme"
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5 smooth-link" />
        ) : (
          <Sun className="w-5 h-5 smooth-link" />
        )}
      </button>

      {/* WhatsApp Button */}
      <button
        onClick={handleClick}
        className="flex items-center justify-center w-14 h-14 bg-emerald-500 rounded-full shadow-xl shadow-emerald-600/30 hover:bg-emerald-600 hover:scale-110 active:scale-95 smooth-btn animate-gentle-float group relative"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="w-8 h-8 fill-white">
          <path d="M16 2C8.269 2 2 8.269 2 16c0 2.505.659 4.853 1.808 6.9L2.25 28.5l5.808-1.508C10.021 28.025 12.016 29 16 29c7.731 0 14-6.269 14-14S23.731 2 16 2zm0 25c-3.58 0-5.325-1.025-7.796-2.07l-2.612.678.7-2.548C5.215 20.73 4 18.59 4 16c0-6.617 5.383-12 12-12s12 5.383 12 12-5.383 12-12 12zm6.673-8.834c-.368-.184-2.176-1.074-2.513-1.197-.336-.123-.582-.184-.827.184-.246.368-.95 1.197-1.166 1.442-.215.246-.43.276-.798.092-1.894-.949-3.134-1.666-4.372-3.801-.153-.264-.016-.406.168-.589.16-.16.368-.429.552-.644.184-.215.246-.368.368-.614.123-.245.061-.46-.03-.583-.092-.123-.827-1.995-1.134-2.731-.298-.718-.604-.621-.827-.632-.213-.011-.46-.011-.705-.011-.245 0-.644.092-.981.46-.337.368-1.288 1.258-1.288 3.068 0 1.81 1.319 3.559 1.503 3.804.184.246 2.592 3.959 6.278 5.548 2.531 1.091 3.047.876 3.599.821.876-.088 2.176-.89 2.482-1.748.307-.859.307-1.595.215-1.748-.092-.153-.337-.246-.705-.43z"></path>
        </svg>

        <span className="absolute right-16 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
