"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, Send } from "lucide-react";
import { SITE_CONFIG, type Locale } from "@/data/site";
import type { Dictionary } from "@/lib/i18n";
import { TREATMENTS } from "@/data/treatments";

const schema = z.object({
  fullName: z.string().min(2),
  country: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  treatment: z.string().min(1),
  preferredLang: z.enum(["pt", "en"]),
  contactMethod: z.enum(["whatsapp", "phone", "email"]),
  enquiry: z.string().min(5).max(1000),
  consent: z.literal(true),
});

type FormValues = z.infer<typeof schema>;

export function PatientEnquiryForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: "Angola",
      preferredLang: locale,
      contactMethod: "whatsapp",
    },
  });

  const onSubmit = () => {
    if (!SITE_CONFIG.formConfigured || !SITE_CONFIG.formEndpoint) {
      setStatusMessage(dict.form.notConnected);
      return;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div>
        <h3 className="text-xl font-bold text-[#12344B]">{dict.form.title}</h3>
        <p className="mt-1 text-sm text-[#475569]">{dict.form.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.fullName} *
          </label>
          <input
            type="text"
            {...register("fullName")}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">
              {locale === "pt" ? "Por favor, indique o seu nome completo." : "Please enter your full name."}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.country} *
          </label>
          <input
            type="text"
            {...register("country")}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          />
          {errors.country && (
            <p className="mt-1 text-xs text-red-600">
              {locale === "pt" ? "Indique o país de residência." : "Please enter your country."}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.phone} *
          </label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="+244 ..."
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">
              {locale === "pt" ? "Indique um número válido." : "Please enter a valid phone number."}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.email}
          </label>
          <input
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">
              {locale === "pt" ? "Email inválido." : "Invalid email address."}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.treatment} *
          </label>
          <select
            {...register("treatment")}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          >
            <option value="">{locale === "pt" ? "Selecionar..." : "Select..."}</option>
            {TREATMENTS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title[locale]}
              </option>
            ))}
          </select>
          {errors.treatment && (
            <p className="mt-1 text-xs text-red-600">
              {locale === "pt" ? "Selecione uma área." : "Please select a treatment."}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
            {dict.form.contactMethod}
          </label>
          <select
            {...register("contactMethod")}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
          >
            <option value="whatsapp">WhatsApp</option>
            <option value="phone">{locale === "pt" ? "Chamada Telefónica" : "Phone Call"}</option>
            <option value="email">Email</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#12344B] mb-1.5">
          {dict.form.enquiry} *
        </label>
        <textarea
          rows={3}
          {...register("enquiry")}
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
        />
        {errors.enquiry && (
          <p className="mt-1 text-xs text-red-600">
            {locale === "pt" ? "Descreva brevemente o seu pedido." : "Please provide a brief enquiry."}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          {...register("consent")}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#FF7900] focus:ring-[#FF7900]"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-[#475569]">
          {dict.form.consent}
        </label>
      </div>
      {errors.consent && (
        <p className="text-xs text-red-600">
          {locale === "pt" ? "É necessário aceitar a política de privacidade." : "You must accept the privacy notice."}
        </p>
      )}

      {statusMessage && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <span>{statusMessage}</span>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF7900] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#E56B00] transition-colors"
      >
        <Send className="h-4 w-4" />
        {dict.form.submit}
      </button>
    </form>
  );
}
