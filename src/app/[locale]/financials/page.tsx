"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ANNUAL_REPORTS, SOCIETY_INFO } from "@/data/society-data";

export default function FinancialsPage() {
  const t = useTranslations("Financials");
  const locale = useLocale();
  const isMr = locale === "mr";

  const financialHighlights = [
    { title: t("stat1"), value: "12.00%", desc: isMr ? "३ वर्षे मुदत ठेव (FDS)" : "3-Year FDS P.Y." },
    { title: t("stat2"), value: "12.50%", desc: isMr ? "४ वर्षे मासिक उत्पन्न (MIS)" : "4-Year MIS P.Y." },
    { title: t("stat3"), value: "6.6 Yrs", desc: isMr ? "विशेष FD दामदुप्पट" : "Special Double FD" },
    { title: t("stat4"), value: "1991", desc: SOCIETY_INFO.regNo },
  ];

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
              {t("title")}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Financial Highlights Grid */}
        <section className="py-12 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialHighlights.map((stat, idx) => (
              <Card key={idx} className="text-center border-primary/15 hover:border-primary/40 hover:shadow-lg transition-all bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl sm:text-3xl font-extrabold text-primary font-heading">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  <p className="font-bold text-sm text-foreground font-heading">{stat.title}</p>
                  <p className="text-xs text-muted-foreground">{stat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Annual Reports Section */}
        <section className="py-12 px-4 max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading">{t("downloadsTitle")}</h2>
          </div>

          {ANNUAL_REPORTS.length === 0 ? (
            <Card className="max-w-2xl mx-auto p-10 text-center space-y-4 border-dashed border-2 border-primary/25 bg-card">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto text-3xl">
                📄
              </div>
              <h3 className="text-lg font-bold text-foreground font-heading">
                {isMr ? "वार्षिक अहवाल लवकरच अपलोड केले जातील" : "Annual Reports Coming Soon"}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isMr
                  ? "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईचे अधिकृत वार्षिक अहवाल व ऑडिट विवरणपत्रे उपलब्ध होताच येथे प्रसिद्ध केली जातील."
                  : "Official annual report PDFs and audit statements for Shivshahi Sahakari Patpedhi Maryadit, Mumbai will be uploaded here once provided."}
              </p>
              <Link href="/contact_us">
                <Button variant="outline" className="text-xs font-semibold mt-2">
                  {isMr ? "अधिक माहितीसाठी संपर्क साधा →" : "Contact Office for Copies →"}
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ANNUAL_REPORTS.map((report, idx) => (
                <Card key={idx} className="border-border hover:shadow-lg transition-all bg-card flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary font-heading w-fit">
                      {report.year}
                    </span>
                    <CardTitle className="text-base font-bold text-foreground font-heading">
                      {isMr ? report.titleMr : report.titleEn}
                    </CardTitle>
                    <CardDescription className="text-xs">PDF • {report.fileSize}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <a
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-xs font-semibold rounded-xl hover:bg-primary/90 transition-all"
                    >
                      {t("downloadReport")}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
