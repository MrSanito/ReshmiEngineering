"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "../lib/contacts";

const initialForm = {
  name: "",
  number: "",
  email: "",
  notes: "",
};

const LeadForm = ({ open, onOpenChange }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setError("");
      setSubmitted(false);
      setSubmitting(false);
    }
  }, [open]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    if (error) setError("");
  };

  const buildWhatsAppMessage = () =>
    [
      "*Quick Quote Request — Reshmi Engineering*",
      `Name: ${form.name.trim()}`,
      `Phone / WhatsApp: ${form.number.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.notes.trim() ? `Requirement: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const number = form.number.trim();

    if (name.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (number.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    setError("");

    let apiDelivered = false;
    try {
      const res = await fetch("/api/send-whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: COMPANY.whatsappNumber,
          name,
          number,
          email: form.email.trim(),
          notes: form.notes.trim(),
        }),
      });
      if (res.ok) {
        const json = await res.json();
        apiDelivered = Boolean(json?.success);
      }
    } catch {
      apiDelivered = false;
    }

    if (!apiDelivered) {
      window.open(getWhatsAppUrl(buildWhatsAppMessage()), "_blank", "noopener,noreferrer");
    }

    setSubmitting(false);
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Request a Machining Quote
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            Share your contact details and part notes to send your inquiry directly to our shop team.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Inquiry Ready
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                Your details have been forwarded. You can also attach CAD or PDF drawings directly in WhatsApp.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                type="button"
                onClick={() => onOpenChange(false)}
                className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form className="grid gap-4 mt-2" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-1.5">
              <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Full Name *
              </Label>
              <Input
                id="name"
                value={form.name}
                placeholder="Rajesh Patel"
                autoComplete="name"
                required
                className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white h-11 rounded-xl"
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="number" className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Phone / WhatsApp Number *
              </Label>
              <Input
                id="number"
                type="tel"
                value={form.number}
                placeholder="+91 98250 00000"
                autoComplete="tel"
                required
                className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white h-11 rounded-xl tabular-nums"
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Email Address (Optional)
              </Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                placeholder="buyer@company.com"
                autoComplete="email"
                className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white h-11 rounded-xl"
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="notes" className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Process, Alloy &amp; Quantity
              </Label>
              <textarea
                id="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
                placeholder="e.g. CNC Turning, SS 304 shafts, 200 pcs, ±0.02mm"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <DialogFooter className="mt-2 gap-2 sm:gap-3">
              <DialogClose asChild>
                <Button type="button" variant="ghost" className="font-semibold text-slate-600 dark:text-slate-300 rounded-xl h-11">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 h-11 rounded-xl shadow-sm flex-1 gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                {submitting ? "Sending..." : "Send Quote Request"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default LeadForm;
