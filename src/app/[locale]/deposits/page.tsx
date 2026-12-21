"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { DepositCalculator } from "@/components/calculator/deposit-calculator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DEPOSIT_SCHEMES,
  SOCIETY_INFO,
  LAKHPATI_MATRIX,
  DDS_MATRIX,
  MDS_MATRIX,
  MIS_MATRIX,
  FDS_MATRIX,
  SchemeRateMatrix,
} from "@/data/society-data";

function RateTableCard({
  titleEn,
  titleMr,
  matrix,
  isMr,
}: {
  titleEn: string;
  titleMr: string;
  matrix: SchemeRateMatrix;
  isMr: boolean;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg sm:text-xl font-extrabold text-primary font-heading">
        {isMr ? titleMr : titleEn}
      </h3>
      <div className="overflow-x-auto border rounded-2xl shadow-sm bg-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-primary/10 text-primary border-b border-primary/20 text-xs sm:text-sm font-semibold">
              {(isMr ? matrix.headersMr : matrix.headersEn).map((h, i) => (
                <th key={i} className="py-3.5 px-4 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y text-xs sm:text-sm">
            {matrix.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-muted/40 transition-colors">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`py-3 px-4 whitespace-nowrap ${
                      ci === 0 ? "font-bold text-foreground" : "font-semibold text-primary"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(matrix.noteEn || matrix.noteMr) && (
        <p className="text-xs text-muted-foreground italic">
          {isMr ? matrix.noteMr : matrix.noteEn}
        </p>
      )}
    </div>
  );
}

export default function DepositsPage() {
  const t = useTranslations("Deposits");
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
              {t("title")}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Special Scheme Highlight Banner */}
        <section className="pt-10 px-4 max-w-6xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-primary via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-3 py-0.5 rounded-full">
                {isMr ? "विशेष ठेव योजना" : "Special FD Scheme"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
                {isMr ? "मुदत ठेव (FDS) मध्ये ६.६ वर्षांत रक्कम दुप्पट!" : "Special Schemes In FDS — Amount Double In 6.6 Years"}
              </h2>
              <p className="text-xs sm:text-sm text-blue-100">
                {isMr
                  ? `अधिक माहितीसाठी कॉल / व्हॉट्सॲप: ${SOCIETY_INFO.phonesDisplay}`
                  : `Call / WhatsApp for details: ${SOCIETY_INFO.phonesDisplay}`}
              </p>
            </div>
            <Link href="/contact_us">
              <Button variant="secondary" className="font-bold text-xs px-6 shrink-0">
                {isMr ? "चौकशी करा →" : "Inquire Now →"}
              </Button>
            </Link>
          </div>
        </section>

        {/* Featured Deposit Schemes Grid */}
        <section className="py-14 px-4 max-w-6xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
              {isMr ? "आमच्या ठेव योजना" : "Our Deposit Products"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground font-heading">
              {isMr ? "आपल्या बचतीवर मिळवा आकर्षक परतावा" : "Smart Deposit Plans For Every Goal"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPOSIT_SCHEMES.map((scheme) => (
              <Card key={scheme.slug} className="border-border hover:shadow-xl hover:border-primary/40 transition-all flex flex-col justify-between bg-card group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-primary/10 text-primary font-heading">
                      {scheme.interestRate}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-medium">{scheme.tenure}</span>
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground font-heading group-hover:text-primary transition-colors">
                    {isMr ? scheme.titleMr : scheme.titleEn}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-xs text-muted-foreground flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between py-1 border-b text-[11px]">
                      <span className="text-muted-foreground">{isMr ? "किमान ठेव रक्कम:" : "Min Amount:"}</span>
                      <span className="font-semibold text-foreground">{scheme.minAmount}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b text-[11px]">
                      <span className="text-muted-foreground">{isMr ? "कर्ज सुविधा:" : "Loan Facility:"}</span>
                      <span className="font-semibold text-primary text-right">{scheme.loanFacility}</span>
                    </div>

                    <ul className="space-y-1.5 pt-2">
                      {(isMr ? scheme.featuresMr : scheme.featuresEn).slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-[11px] leading-tight">
                          <span className="text-emerald-500 font-bold shrink-0">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={`/deposits/${scheme.slug}`}>
                    <Button variant="outline" size="sm" className="w-full text-xs font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      {isMr ? "संपूर्ण तक्ता व माहिती पहा →" : "View Rate Table & Details →"}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Official Brochure Rate Charts */}
        <section className="py-12 px-4 max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
              {isMr ? "अधिकृत व्याजदर तक्ते" : "Official Rate Charts"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading">{t("ratesTitle")}</h2>
          </div>

          <RateTableCard titleEn="1. Fixed Deposit Scheme (FDS)" titleMr="१. मुदत ठेव योजना (FDS)" matrix={FDS_MATRIX} isMr={isMr} />
          <RateTableCard titleEn="2. Monthly Income Scheme (MIS)" titleMr="२. मासिक उत्पन्न योजना (MIS)" matrix={MIS_MATRIX} isMr={isMr} />
          <RateTableCard titleEn="3. Monthly Deposit Scheme (MDS / RD)" titleMr="३. मासिक ठेव योजना (MDS / RD)" matrix={MDS_MATRIX} isMr={isMr} />
          <RateTableCard titleEn="4. Daily Deposit Scheme (DDS)" titleMr="४. दैनिक ठेव योजना (DDS)" matrix={DDS_MATRIX} isMr={isMr} />
          <RateTableCard titleEn="5. Lakhpati Scheme (₹1,00,000 Target)" titleMr="५. लखपती ठेव योजना (₹१,००,००० लक्ष्य)" matrix={LAKHPATI_MATRIX} isMr={isMr} />
        </section>

        {/* Interactive Deposit Calculator */}
        <section className="py-12 px-4 max-w-6xl mx-auto">
          <DepositCalculator />
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
