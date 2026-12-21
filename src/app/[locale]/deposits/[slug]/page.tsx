"use client";

import React, { use } from "react";
import { useLocale } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { DepositCalculator } from "@/components/calculator/deposit-calculator";
import { Card } from "@/components/ui/card";
import { DEPOSIT_SCHEMES, DepositScheme, SOCIETY_INFO } from "@/data/society-data";

export default function DepositSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const locale = useLocale();
  const isMr = locale === "mr";

  const foundScheme = DEPOSIT_SCHEMES.find((s) => s.slug === slug);
  const deposit: DepositScheme = foundScheme || {
    slug,
    titleEn: slug.replace(/-/g, " ").toUpperCase(),
    titleMr: slug.replace(/-/g, " "),
    interestRate: "Contact branch",
    minAmount: "Contact branch",
    tenure: "Flexible",
    loanFacility: "Contact branch for details",
    featuresEn: [
      "Transparent cooperative deposit schemes from Shivshahi Sahakari Patpedhi Maryadit, Mumbai",
      "Direct member assistance via phone & WhatsApp: 8779970185 / 9594691208",
    ],
    featuresMr: [
      "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईच्या पारदर्शक सहकारी ठेव योजना",
      "थेट संपर्क (कॉल / व्हॉट्सॲप): 8779970185 / 9594691208",
    ],
  };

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
              <span>{isMr ? "ठेव योजना तपशील" : "Deposit Scheme Details"}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-5xl font-heading">
              {isMr ? deposit.titleMr : deposit.titleEn}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {isMr
                ? `${deposit.interestRate} • मुदत: ${deposit.tenure}`
                : `${deposit.interestRate} • Tenure: ${deposit.tenure}`}
            </p>
          </div>
        </section>

        {/* Key Highlights Grid */}
        <section className="py-12 px-4 max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border-primary/15 bg-card">
              <div className="text-xs text-muted-foreground mb-1">{isMr ? "व्याजदर / परतावा" : "Interest Rate"}</div>
              <div className="text-xl font-black text-primary font-heading">{deposit.interestRate}</div>
            </Card>

            <Card className="p-6 border-primary/15 bg-card">
              <div className="text-xs text-muted-foreground mb-1">{isMr ? "किमान गुंतवणूक" : "Min Investment"}</div>
              <div className="text-xl font-black text-foreground font-heading">{deposit.minAmount}</div>
            </Card>

            <Card className="p-6 border-primary/15 bg-card">
              <div className="text-xs text-muted-foreground mb-1">{isMr ? "ठेव मुदत" : "Deposit Tenure"}</div>
              <div className="text-xl font-black text-foreground font-heading">{deposit.tenure}</div>
            </Card>

            <Card className="p-6 border-primary/15 bg-card">
              <div className="text-xs text-muted-foreground mb-1">{isMr ? "कर्ज सुविधा" : "Loan Facility"}</div>
              <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-heading">{deposit.loanFacility}</div>
            </Card>
          </div>

          {/* Official Brochure Rate Table (if available) */}
          {deposit.rateMatrix && (
            <div className="space-y-3">
              <h2 className="text-2xl font-bold font-heading text-foreground">
                {isMr ? "अधिकृत परतावा तक्ता" : "Official Rate & Return Table"}
              </h2>
              <div className="overflow-x-auto border rounded-2xl shadow-sm bg-card">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-primary/10 text-primary border-b border-primary/20 text-xs sm:text-sm font-semibold">
                      {(isMr ? deposit.rateMatrix.headersMr : deposit.rateMatrix.headersEn).map((h, i) => (
                        <th key={i} className="py-3.5 px-4 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs sm:text-sm">
                    {deposit.rateMatrix.rows.map((row, idx) => (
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
              {(deposit.rateMatrix.noteEn || deposit.rateMatrix.noteMr) && (
                <p className="text-xs text-muted-foreground italic">
                  {isMr ? deposit.rateMatrix.noteMr : deposit.rateMatrix.noteEn}
                </p>
              )}
            </div>
          )}

          {/* Scheme Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-foreground">
                {isMr ? "योजनेची प्रमुख वैशिष्ट्ये व फायदे" : "Key Features & Benefits"}
              </h2>
              <div className="space-y-3">
                {(isMr ? deposit.featuresMr : deposit.featuresEn).map((f, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-card border">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm text-foreground leading-relaxed">{f}</span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/15 space-y-2">
                <h3 className="text-sm font-bold text-primary font-heading">
                  {isMr ? "ठेव खाते कसे सुरू करावे?" : "How to Open This Account?"}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {isMr
                    ? `अधिक माहितीसाठी आणि खाते उघडण्यासाठी कृपया कॉल किंवा व्हॉट्सॲप करा: ${SOCIETY_INFO.phonesDisplay} | ईमेल: ${SOCIETY_INFO.email}`
                    : `Call or WhatsApp us at ${SOCIETY_INFO.phonesDisplay} or email ${SOCIETY_INFO.email} with your KYC documents to open this deposit account.`}
                </p>
              </div>
            </div>

            <div>
              <DepositCalculator />
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
