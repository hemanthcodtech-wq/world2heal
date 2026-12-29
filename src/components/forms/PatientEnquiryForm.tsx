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
  city: z.string().optional(),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  enquiryFor: z.string().min(1),
  ageGroup: z.string().optional(),
  treatment: z.string().min(1),
  assistanceType: z.string().min(1),
  enquiry: z.string().optional(),
  timeline: z.string().optional(),
  preferredLang: z.enum(["pt", "en"]),
  contactMethod: z.enum(["whatsapp", "phone", "email"]),
  consent: z.literal(true),
});

type FormValues = z.infer<typeof schema>;

export function PatientEnquiryForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const isPt = locale === "pt";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: "Angola",
      enquiryFor: "self",
      assistanceType: "treatment",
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
      className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div>
        <h3 className="text-xl font-bold text-[#12344B]">{dict.form.title}</h3>
        <p className="mt-1 text-sm text-[#475569]">{dict.form.subtitle}</p>
      </div>

      {/* A. Your Contact Information */}
      <div className="space-y-4">
        <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FF7900] border-b border-slate-100 pb-2">
          {isPt ? "A. Os Seus Dados de Contacto" : "A. Your Contact Information"}
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {dict.form.fullName} *
            </label>
            <input
              type="text"
              {...register("fullName")}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {isPt ? "Indique o seu nome completo." : "Please enter your full name."}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {dict.form.country} *
            </label>
            <input
              type="text"
              {...register("country")}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
            {errors.country && (
              <p className="mt-1 text-xs text-red-600">
                {isPt ? "Indique o país." : "Please enter your country."}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Cidade" : "City"}
            </label>
            <input
              type="text"
              {...register("city")}
              placeholder={isPt ? "Ex: Luanda" : "e.g. Luanda"}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Telemóvel / WhatsApp *" : "Mobile / WhatsApp Number *"}
            </label>
            <input
              type="tel"
              {...register("phone")}
              placeholder="+244 ..."
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">
                {isPt ? "Indique um número válido." : "Please enter a valid number."}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {dict.form.email}
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* B. Patient Information */}
      <div className="space-y-4">
        <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#159A9A] border-b border-slate-100 pb-2">
          {isPt ? "B. Informação do Paciente" : "B. Patient Information"}
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Para quem é este pedido? *" : "Who is this enquiry for? *"}
            </label>
            <select
              {...register("enquiryFor")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="self">{isPt ? "Para mim próprio(a)" : "Myself"}</option>
              <option value="family">{isPt ? "Para um familiar" : "A family member"}</option>
              <option value="other">{isPt ? "Outra pessoa" : "Someone else"}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Faixa etária do paciente" : "Patient's age group"}
            </label>
            <select
              {...register("ageGroup")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="">{isPt ? "Selecionar..." : "Select..."}</option>
              <option value="child">{isPt ? "Criança (0–17)" : "Child (0–17)"}</option>
              <option value="adult">{isPt ? "Adulto (18–59)" : "Adult (18–59)"}</option>
              <option value="senior">{isPt ? "Sénior (60+)" : "Senior (60+)"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* C. Medical Assistance Required */}
      <div className="space-y-4">
        <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FF7900] border-b border-slate-100 pb-2">
          {isPt ? "C. Assistência Médica Pretendida" : "C. Medical Assistance Required"}
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Especialidade Médica *" : "Medical Speciality *"}
            </label>
            <select
              {...register("treatment")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="">{isPt ? "Selecionar..." : "Select..."}</option>
              {TREATMENTS.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.title[locale]}
                </option>
              ))}
            </select>
            {errors.treatment && (
              <p className="mt-1 text-xs text-red-600">
                {isPt ? "Selecione uma especialidade." : "Please select a speciality."}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Tipo de Assistência Pretendida *" : "Type of Assistance Required *"}
            </label>
            <select
              {...register("assistanceType")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="treatment">{isPt ? "Coordenação de Tratamento" : "Treatment Coordination"}</option>
              <option value="second-opinion">{isPt ? "Segunda Opinião" : "Second Opinion"}</option>
              <option value="diagnostics">{isPt ? "Diagnóstico / Check-up" : "Diagnostics / Check-up"}</option>
              <option value="general">{isPt ? "Informação Geral" : "General Information"}</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Breve Mensagem (Sem dados clínicos sensíveis)" : "Brief Enquiry / Message"}
            </label>
            <textarea
              rows={3}
              {...register("enquiry")}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* D. Travel and Communication Preferences */}
      <div className="space-y-4">
        <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#159A9A] border-b border-slate-100 pb-2">
          {isPt ? "D. Preferências de Viagem e Comunicação" : "D. Travel and Communication Preferences"}
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {isPt ? "Quando pretende viajar?" : "When are you considering treatment?"}
            </label>
            <select
              {...register("timeline")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="asap">{isPt ? "O mais breve possível" : "As soon as possible"}</option>
              <option value="1-3months">{isPt ? "1 a 3 meses" : "1 to 3 months"}</option>
              <option value="exploring">{isPt ? "Apenas a explorar opções" : "Just exploring options"}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {dict.form.preferredLang} *
            </label>
            <select
              {...register("preferredLang")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="pt">Português</option>
              <option value="en">English</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#12344B] mb-1.5">
              {dict.form.contactMethod} *
            </label>
            <select
              {...register("contactMethod")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#12344B] focus:border-[#FF7900] focus:outline-none"
            >
              <option value="whatsapp">WhatsApp</option>
              <option value="phone">{isPt ? "Chamada Telefónica" : "Phone Call"}</option>
              <option value="email">Email</option>
            </select>
          </div>
        </div>
      </div>

      {/* E. Consent */}
      <div className="space-y-2">
        <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#12344B]">
          {isPt ? "E. Consentimento" : "E. Consent"}
        </h4>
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
            {isPt ? "É necessário aceitar a política de privacidade." : "You must accept the privacy notice."}
          </p>
        )}
      </div>

      {statusMessage && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <span>{statusMessage}</span>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF7900] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#FF7900]/25 hover:bg-[#E56B00] transition-all"
      >
        <Send className="h-4 w-4" />
        {dict.form.submit}
      </button>
    </form>
  );
}
