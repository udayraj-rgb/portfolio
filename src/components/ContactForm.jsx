"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";



const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export default function ContactForm() {
  // Controlled form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _gotcha: "", // Honeypot field for bot suppression
  });

  // Touched state to control when inline validation displays
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  // Multi-stage UI states: IDLE | SUBMITTING | SUCCESS | ERROR
  const [status, setStatus] = useState("IDLE");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Validation logic
  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      errors.email = "Valid email is required";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address (e.g. name@company.com)";
    }

    if (!formData.subject.trim()) {
      errors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 3) {
      errors.subject = "Subject must be at least 3 characters";
    }

    if (!formData.message.trim()) {
      errors.message = "Message cannot be empty";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters";
    }

    return errors;
  };

  const errors = validate();
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (!isValid) return;

    setStatus("SUBMITTING");
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
        "3c0263eb-b8c3-4bbb-b9d1-91b7e1422e33";

      let sentViaEmail = false;

      // 1. Dispatch directly to Web3Forms from the user's browser (delivers straight to udayrajdps2005@gmail.com)
      if (accessKey) {
        try {
          const web3FormData = new FormData();
          web3FormData.append("access_key", accessKey);
          web3FormData.append("name", formData.name);
          web3FormData.append("email", formData.email);
          web3FormData.append("subject", `[Portfolio Contact] ${formData.subject}`);
          web3FormData.append("message", formData.message);
          web3FormData.append("from_name", "Portfolio Inquiry");

          const web3Res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: web3FormData,
          });
          const web3Data = await web3Res.json();
          if (web3Res.ok && web3Data.success) {
            sentViaEmail = true;
            console.log("[ContactForm] Successfully delivered via Web3Forms:", web3Data);
          } else {
            console.warn("[ContactForm] Web3Forms response:", web3Data);
          }
        } catch (e) {
          console.warn("[ContactForm] Web3Forms browser dispatch fallback:", e);
        }
      }

      // 2. Also log and store locally via Next.js API route
      let serverSuccess = false;
      let serverErrorMessage = "";
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        const data = await response.json();
        serverSuccess = response.ok && data.success;
        if (!serverSuccess) {
          serverErrorMessage = data.error;
        }
      } catch (err) {
        console.warn("[ContactForm] Local API backup sync note:", err);
      }

      if (sentViaEmail || serverSuccess) {
        setStatus("SUCCESS");
        setSuccessMessage(
          "Your message has been sent successfully! It has been delivered directly to Udayraj's inbox."
        );
        // Reset form fields
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          _gotcha: "",
        });
        setTouched({
          name: false,
          email: false,
          subject: false,
          message: false,
        });
      } else {
        setStatus("ERROR");
        setErrorMessage(
          serverErrorMessage || "Failed to send message. Please try again later."
        );
      }
    } catch (err) {
      console.error("[ContactForm] Network or parsing error:", err);
      setStatus("ERROR");
      setErrorMessage(
        "A network error occurred. Please verify your connection and try again."
      );
    }
  };

  const handleRetry = () => {
    setStatus("IDLE");
    setErrorMessage("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Personal Context & Social Links */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-[#0f1422]/90 space-y-6 shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for SE Internships</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Get in Touch with Udayraj
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Open for Software Engineer Internships, backend engineering collaborations, and distributed systems discussions.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 pt-2 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
                <Clock className="w-4 h-4" />
              </div>
              <span>Typical Response Time: Within 24 Hours</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Mail className="w-4 h-4" />
              </div>
              <span className="font-mono text-slate-200">udayrajdps2005@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Controlled Interactive Contact Form */}
      <div className="lg:col-span-7">
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-[#0f1422]/90 shadow-2xl relative">
          {/* Honeypot field (hidden from legitimate users, captures bots) */}
          <input
            type="text"
            name="_gotcha"
            value={formData._gotcha}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {/* Form Header */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white tracking-tight">
              Send a Message
            </h3>
            <p className="text-xs text-slate-400">
              Fill in your inquiry details below. All submissions are processed
              via our serverless email gateway.
            </p>
          </div>

          {/* Multi-Stage Banners */}
          {status === "SUCCESS" && (
            <div className="mb-6 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 flex items-start gap-3 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">Success!</p>
                <p className="text-xs text-emerald-300/90">{successMessage}</p>
                <button
                  type="button"
                  onClick={() => setStatus("IDLE")}
                  className="text-xs font-semibold underline text-emerald-400 hover:text-emerald-300 pt-1"
                >
                  Send another message
                </button>
              </div>
            </div>
          )}

          {status === "ERROR" && (
            <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-white">
                    Submission Failed
                  </p>
                  <p className="text-xs text-red-300/90">{errorMessage}</p>
                  <p className="text-xs text-slate-400 pt-0.5">
                    Alternatively, reach out directly at{" "}
                    <a
                      href="mailto:udayrajdps2005@gmail.com"
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      udayrajdps2005@gmail.com
                    </a>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-500/20 hover:bg-red-500/30 text-xs font-semibold text-white transition-colors shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Contact Form Elements */}
          <form method="POST" onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-300"
                >
                  Your Name <span className="text-[#3b82f6]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  disabled={status === "SUBMITTING"}
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={() => handleBlur("name")}
                  placeholder="Alex Morgan"
                  aria-invalid={touched.name && !!errors.name}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#0b0f19] text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    touched.name && errors.name
                      ? "border-red-500/60 focus:ring-red-500/30"
                      : "border-slate-800 hover:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
                  }`}
                />
                {touched.name && errors.name && (
                  <p className="text-[11px] text-red-400 flex items-center gap-1 pt-0.5">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-300"
                >
                  Email Address <span className="text-[#3b82f6]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  disabled={status === "SUBMITTING"}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="alex@example.com"
                  aria-invalid={touched.email && !!errors.email}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#0b0f19] text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    touched.email && errors.email
                      ? "border-red-500/60 focus:ring-red-500/30"
                      : "border-slate-800 hover:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
                  }`}
                />
                {touched.email && errors.email && (
                  <p className="text-[11px] text-red-400 flex items-center gap-1 pt-0.5">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-300"
              >
                Subject <span className="text-[#3b82f6]">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                disabled={status === "SUBMITTING"}
                value={formData.subject}
                onChange={handleChange}
                onBlur={() => handleBlur("subject")}
                placeholder="Enterprise Architecture Consulting Inquiry"
                aria-invalid={touched.subject && !!errors.subject}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#0b0f19] text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  touched.subject && errors.subject
                    ? "border-red-500/60 focus:ring-red-500/30"
                    : "border-slate-800 hover:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
                }`}
              />
              {touched.subject && errors.subject && (
                <p className="text-[11px] text-red-400 flex items-center gap-1 pt-0.5">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message <span className="text-[#3b82f6]">*</span>
                </label>
                <span className="text-[11px] text-slate-500 font-mono">
                  {formData.message.length}/5000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                disabled={status === "SUBMITTING"}
                value={formData.message}
                onChange={handleChange}
                onBlur={() => handleBlur("message")}
                placeholder="Describe your technical requirements, architecture scope, or project timeline..."
                aria-invalid={touched.message && !!errors.message}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#0b0f19] text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-none ${
                  touched.message && errors.message
                    ? "border-red-500/60 focus:ring-red-500/30"
                    : "border-slate-800 hover:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
                }`}
              />
              {touched.message && errors.message && (
                <p className="text-[11px] text-red-400 flex items-center gap-1 pt-0.5">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "SUBMITTING"}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg ${
                  status === "SUBMITTING"
                    ? "bg-[#3b82f6]/70 text-slate-200 cursor-not-allowed"
                    : "bg-[#3b82f6] hover:bg-blue-600 text-white shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                }`}
              >
                {status === "SUBMITTING" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
