"use client";
import { useEffect, useState } from "react";
import { X, Check, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { getWhatsAppUrl } from "../lib/contacts";

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .refine((val) => val.replace(/\D/g, "").length >= 8, "Please enter a valid phone number"),
  message: z.string().trim().min(5, "Please describe the material, quantity, or tolerance"),
});

export default function InquireModal({ product, isOpen, onClose }) {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  useEffect(() => {
    if (!isOpen) {
      setIsSuccess(false);
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const onSubmit = async (data) => {
    const lines = [
      `*Inquiry for: ${product?.name || "Machining Job Work"}*`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Requirement: ${data.message}`,
    ].filter(Boolean);

    const whatsappUrl = getWhatsAppUrl(lines.join("\n"));
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setIsSuccess(true);
    reset();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="inquire-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquire-modal-title"
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <motion.div
              key="inquire-panel"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 w-full max-w-md overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-slate-200 dark:border-white/10 flex justify-between items-start bg-slate-50 dark:bg-slate-950/60">
                <div>
                  <h3 id="inquire-modal-title" className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Request Process Quote
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    {product ? product.name : "Custom Lathe & CNC Job Work"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 -mr-2 -mt-1 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors"
                  aria-label="Close inquiry dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center">
                      <Check className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        WhatsApp Message Prepared
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">
                        You can attach your CAD, PDF, or part photo directly in the WhatsApp chat.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="inquire-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Name *
                      </label>
                      <input
                        id="inquire-name"
                        {...register("name")}
                        autoComplete="name"
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="inquire-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquire-phone"
                        type="tel"
                        {...register("phone")}
                        autoComplete="tel"
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 tabular-nums"
                        placeholder="+91 98250 00000"
                      />
                      {errors.phone && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="inquire-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="inquire-email"
                        type="email"
                        {...register("email")}
                        autoComplete="email"
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="buyer@company.com"
                      />
                      {errors.email && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="inquire-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Part Details *
                      </label>
                      <textarea
                        id="inquire-message"
                        {...register("message")}
                        rows={3}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                        placeholder="Material grade, batch quantity, and key tolerances..."
                      />
                      {errors.message && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {isSubmitting ? "Preparing..." : "Continue to WhatsApp"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
