"use client";

import React from "react";
import { useLocale } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { Card, CardContent } from "@/components/ui/card";
import { DIGITAL_SERVICES, SOCIETY_INFO } from "@/data/society-data";

export default function ServicesPage() {
  const locale = useLocale();
  const isMr = locale === "mr";

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <section className="bg-gradient-to-r from-primary/15 via-primary/5 to-background py-16 px-4 border-b">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
              <span>{isMr ? SOCIETY_INFO.nameMr : SOCIETY_INFO.nameEn}</span>
              <span>•</span>
              <span>{SOCIETY_INFO.taglineEn}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-5xl font-heading">
              {isMr ? "सहकारी बँकिंग व सभासद सेवा" : "Cooperative Banking & Member Services"}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {isMr ? SOCIETY_INFO.loanHighlightMr : SOCIETY_INFO.loanHighlightEn}
            </p>
          </div>
        </section>

        <section className="py-16 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_SERVICES.map((s) => (
              <Card key={s.id} className="p-6 border-border hover:border-primary/40 hover:shadow-lg transition-all bg-card flex flex-col justify-between group">
                <CardContent className="p-0 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform">
                    {s.icon === "server" && "🖥️"}
                    {s.icon === "credit-card" && "💳"}
                    {s.icon === "arrow-right-left" && "⚡"}
                    {s.icon === "qr-code" && "📱"}
                    {s.icon === "smartphone" && "📲"}
                    {s.icon === "file-check" && "📑"}
                    {s.icon === "bell" && "🔔"}
                    {s.icon === "wallet" && "💰"}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground font-heading mb-2 group-hover:text-primary transition-colors">
                      {isMr ? s.titleMr : s.titleEn}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {isMr ? s.descMr : s.descEn}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
