"use client";
import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getWhatsAppUrl } from "../lib/contacts";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export default function InquireModal({ product, isOpen, onClose }) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
      return () => cancelAnimationFrame(id);
    }
    setIsVisible(false);
    const timer = setTimeout(() => setShouldRender(false), 320);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!shouldRender) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shouldRender, onClose]);

  const onSubmit = async (data) => {
    const text =
      `*New Inquiry for: ${product?.name || "General Query"}*\n\n` +
      `*Name:* ${data.name}\n` +
      `*Email:* ${data.email}\n` +
      `*Phone:* ${data.phone}\n` +
      `*Message:* ${data.message}`;

    const whatsappUrl = getWhatsAppUrl(text);
    window.open(whatsappUrl, "_blank");

    setIsSuccess(true);
    reset();
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3000);
  };

  if (!shouldRender) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-950/65 backdrop-blur-sm z-50 transition-opacity duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Dialog container */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <div
          className={`pointer-events-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-white/10 w-full max-w-md overflow-hidden transition-[opacity,transform] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isVisible
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-3"
          }`}
        >
          <div className="p-6 border-b border-slate-200/70 dark:border-white/10 flex justify-between items-center bg-slate-50 dark:bg-slate-950/60">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Inquire Now</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {product ? `For: ${product.name}` : "Get a quote"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full smooth-btn"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            </button>
          </div>

          <div className="p-6 relative">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in-up">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Inquiry Sent!</h4>
                <p className="text-slate-600 dark:text-slate-400">We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                  <input
                    {...register("name")}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-[border-color,box-shadow] duration-200"
                    placeholder="Your Name"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input
                    {...register("email")}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-[border-color,box-shadow] duration-200"
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <input
                    {...register("phone")}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-[border-color,box-shadow] duration-200"
                    placeholder="+91 63516 85210"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-[border-color,box-shadow] duration-200 resize-none"
                    placeholder="Share material, quantity, and tolerances..."
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 smooth-btn disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Send on WhatsApp"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
