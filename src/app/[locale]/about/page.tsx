"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SOCIETY_INFO } from "@/data/society-data";

export default function AboutPage() {
  const t = useTranslations("About");
  const locale = useLocale();
  const isMr = locale === "mr";

  const highlights = [
    {
      badge: "1991",
      titleEn: "Registered Cooperative Society",
      titleMr: "१९९१: नोंदणीकृत सहकारी पतपेढी",
      descEn: `Officially registered in Mumbai under Registration No. ${SOCIETY_INFO.regNo}.`,
      descMr: `नोंदणी क्र. ${SOCIETY_INFO.regNo} अंतर्गत मुंबईमध्ये अधिकृत नोंदणी.`,
    },
    {
      badge: "Deposits",
      titleEn: "6 High-Yield Deposit Plans",
      titleMr: "आकर्षक ठेव योजना",
      descEn: "Lakhpati Scheme, Daily Deposit (DDS up to 10.5%), Monthly Deposit (MDS/RD up to 12%), MIS (up to 12.5%), FDS (up to 12%), and Double in 6.6 Years.",
      descMr: "लखपती योजना, दैनिक ठेव (DDS १०.५% पर्यंत), मासिक ठेव (MDS/RD १२% पर्यंत), MIS (१२.५% पर्यंत), FDS (१२% पर्यंत) व ६.६ वर्षांत दामदुप्पट.",
    },
    {
      badge: "Loans",
      titleEn: "All Loans & Gold Loan",
      titleMr: "सर्व प्रकारची कर्जे व सोने तारण",
      descEn: "All types of loan available including Gold Loan, Personal, Business, Property Mortgage, Home, and Vehicle loans.",
      descMr: "सोने तारण कर्जासह वैयक्तिक, व्यवसाय, मालमत्ता तारण, गृहकर्ज आणि वाहन कर्ज उपलब्ध.",
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 pb-16">
        {/* Banner */}
        <section className="relative py-20 px-4 border-b overflow-hidden bg-gradient-to-br from-primary via-blue-900 to-indigo-950 text-white">
          <div className="relative max-w-5xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold">
              <span>{isMr ? SOCIETY_INFO.nameMr : SOCIETY_INFO.nameEn}</span>
              <span>•</span>
              <span>{isMr ? "नोंदणी क्र. " : "Reg No. "}{SOCIETY_INFO.regNo}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl font-heading">
              {t("title")}
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Overview & Vision/Mission */}
        <section className="py-16 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
                {SOCIETY_INFO.taglineEn}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground font-heading leading-tight">
                {t("historyTitle")}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                {t("historyDesc")}
              </p>
              <blockquote className="border-l-4 border-primary pl-4 py-1 text-sm italic text-foreground">
                &ldquo;{isMr ? SOCIETY_INFO.quoteMr : SOCIETY_INFO.quoteEn}&rdquo;
              </blockquote>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/15">
                  <div className="font-extrabold text-primary text-2xl font-heading">1991</div>
                  <div className="text-xs text-muted-foreground font-medium">{isMr ? "नोंदणी वर्ष" : "Registered"}</div>
                </div>
                <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                  <div className="font-extrabold text-amber-600 dark:text-amber-400 text-2xl font-heading">12.5%</div>
                  <div className="text-xs text-muted-foreground font-medium">{isMr ? "कमाल MIS दर" : "Max MIS Rate"}</div>
                </div>
                <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-500/20 col-span-2 sm:col-span-1">
                  <div className="font-extrabold text-teal-600 dark:text-teal-400 text-2xl font-heading">6.6 Yr</div>
                  <div className="text-xs text-muted-foreground font-medium">{isMr ? "FD दामदुप्पट" : "FD Double"}</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-primary shadow-lg p-6 bg-card">
                <h3 className="text-xl font-bold text-primary font-heading mb-2">{t("visionTitle")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t("visionDesc")}</p>
              </Card>

              <Card className="border-l-4 border-l-amber-500 shadow-lg p-6 bg-card">
                <h3 className="text-xl font-bold text-amber-600 dark:text-amber-400 font-heading mb-2">{t("missionTitle")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t("missionDesc")}</p>
              </Card>

              <Card className="border-l-4 border-l-emerald-500 shadow-lg p-6 bg-card">
                <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-heading mb-2">
                  {isMr ? "अधिक माहिती व इतिहास" : "History & Leadership Updates"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isMr
                    ? "संस्थेचा सविस्तर इतिहास, संचालक मंडळ आणि सामाजिक उपक्रमांची माहिती लवकरच अद्ययावत केली जाईल."
                    : "Detailed founding history, milestones, Board of Directors, and office addresses will be updated as documents are added."}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-16 px-4 bg-muted/40 border-y">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading">
                {isMr ? "प्रमुख वैशिष्ट्ये" : "Key Highlights"}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((m, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-card border shadow-sm">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-extrabold text-xs mb-3 font-heading">
                    {m.badge}
                  </span>
                  <h3 className="text-lg font-bold text-foreground font-heading mb-2">
                    {isMr ? m.titleMr : m.titleEn}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {isMr ? m.descMr : m.descEn}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link href="/deposits">
                <Button className="text-xs font-bold px-6">
                  {isMr ? "सर्व ठेव योजना व अधिकृत तक्ते पहा →" : "Explore All Deposit Schemes & Rate Charts →"}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
