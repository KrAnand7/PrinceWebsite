"use client";

import React from "react";
import { useLocale } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTASection } from "@/components/cta-section";
import { BRANCHES, SOCIETY_INFO } from "@/data/society-data";

export default function BranchesPage() {
  const locale = useLocale();
  const isMr = locale === "mr";

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 pb-16">
        {/* Banner Section */}
        <section className="bg-gradient-to-r from-primary/15 via-primary/5 to-background py-16 px-4 border-b">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
              <span>{isMr ? SOCIETY_INFO.nameMr : SOCIETY_INFO.nameEn}</span>
              <span>•</span>
              <span>{isMr ? "नोंदणी क्र. " : "Reg No. "}{SOCIETY_INFO.regNo}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-5xl font-heading">
              {isMr ? "कार्यालय व शाखा माहिती" : "Office & Branch Information"}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {isMr
                ? "मुंबईतील मुख्य कार्यालय व शाखांचे संपूर्ण पत्ते लवकरच अद्ययावत केले जातील. तोपर्यंत खालील मोबाईल/व्हॉट्सॲप क्रमांकांवर संपर्क साधा."
                : "Full street addresses and additional branch details will be updated once provided. Reach us anytime via phone or WhatsApp below."}
            </p>
          </div>
        </section>

        {/* Office Grid */}
        <section className="py-12 px-4 max-w-4xl mx-auto space-y-6">
          {BRANCHES.map((b, idx) => (
            <Card key={b.slug} className="hover:shadow-lg transition-all border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center text-xs font-heading">
                    {idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-muted text-muted-foreground uppercase">
                    {isMr ? "मुख्य कार्यालय" : "Head Office"}
                  </span>
                </div>
                <CardTitle className="text-xl font-bold text-foreground font-heading">
                  {isMr ? b.nameMr : b.nameEn}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p className="leading-relaxed">
                  📍 {isMr ? b.addressMr : b.addressEn}
                </p>
                <p className="font-semibold text-primary">
                  📞 {b.phone}
                </p>
                <p className="text-xs text-muted-foreground">
                  ✉️{" "}
                  <a href={`mailto:${b.email}`} className="text-primary hover:underline">
                    {b.email}
                  </a>
                </p>
              </CardContent>
            </Card>
          ))}
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
