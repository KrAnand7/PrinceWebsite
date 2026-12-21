"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { Card } from "@/components/ui/card";
import { SOCIETY_INFO } from "@/data/society-data";

export default function SocialInitiativesPage() {
  const t = useTranslations("About");
  const locale = useLocale();
  const isMr = locale === "mr";

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <section className="py-20 px-4 border-b bg-gradient-to-br from-primary via-blue-900 to-indigo-950 text-white">
          <div className="max-w-5xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold">
              <span>{isMr ? SOCIETY_INFO.nameMr : SOCIETY_INFO.nameEn}</span>
              <span>•</span>
              <span>{isMr ? "नोंदणी क्र. " : "Reg No. "}{SOCIETY_INFO.regNo}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl font-heading">
              {t("socialTitle")}
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              {t("socialDesc")}
            </p>
          </div>
        </section>

        <section className="py-16 px-4 max-w-4xl mx-auto">
          <Card className="p-10 text-center space-y-4 border-dashed border-2 border-primary/25 bg-card">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto text-3xl">
              🤝
            </div>
            <h2 className="text-xl font-bold text-foreground font-heading">
              {isMr ? "सामाजिक उपक्रम माहिती लवकरच अद्ययावत होईल" : "Community Initiatives Coming Soon"}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isMr
                ? "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईमार्फत राबविण्यात येणाऱ्या सामाजिक उपक्रमांची माहिती व छायाचित्रे लवकरच येथे प्रसिद्ध केली जातील."
                : "Details and photographs of social welfare initiatives by Shivshahi Sahakari Patpedhi Maryadit, Mumbai will be published here once provided."}
            </p>
          </Card>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
