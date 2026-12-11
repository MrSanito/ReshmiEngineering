"use client";
import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { getWhatsAppUrl } from "../lib/contacts";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().min(10, "Message should be at least 10 characters"),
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
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="inquire-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              key="inquire-panel"
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="pointer-events-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-white/10 w-full max-w-md overflow-hidden"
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
                  className="btn btn-ghost btn-sm btn-circle"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                </button>
              </div>

              <div className="p-6 relative">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mb-4">
                      <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Inquiry Sent!</h4>
                    <p className="text-slate-600 dark:text-slate-400">We&apos;ll get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                      <input
                        {...register("name")}
                        className="input input-bordered w-full rounded-xl bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700"
                        placeholder="Your Name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                      <input
                        {...register("email")}
                        className="input input-bordered w-full rounded-xl bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700"
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                      <input
                        {...register("phone")}
                        className="input input-bordered w-full rounded-xl bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700"
                        placeholder="+91 63516 85210"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                      <textarea
                        {...register("message")}
                        rows={3}
                        className="textarea textarea-bordered w-full rounded-xl bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 resize-none"
                        placeholder="Share material, quantity, and tolerances..."
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-primary w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 border-0 text-white font-bold"
                    >
                      {isSubmitting ? (
                        <span className="loading loading-spinner loading-sm" />
                      ) : (
                        "Send on WhatsApp"
                      )}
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
