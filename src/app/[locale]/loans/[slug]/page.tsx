"use client";

import React, { use } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { EmiCalculator } from "@/components/calculator/emi-calculator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LOAN_SCHEMES, LoanScheme, SOCIETY_INFO } from "@/data/society-data";

export default function LoanSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const locale = useLocale();
  const isMr = locale === "mr";

  const foundLoan = LOAN_SCHEMES.find((l) => l.slug === slug);
  const loan: LoanScheme = foundLoan || {
    slug,
    titleEn: slug.replace(/-/g, " ").toUpperCase(),
    titleMr: slug.replace(/-/g, " "),
    interestRate: "Contact for current rate",
    maxAmount: "As per society policy",
    tenure: "Flexible tenure",
    category: "business",
    featuresEn: [
      "All types of loans & Gold Loan available at Shivshahi Sahakari Patpedhi Maryadit, Mumbai",
      "Transparent terms and simple documentation",
    ],
    featuresMr: [
      "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईमध्ये सर्व प्रकारची कर्जे आणि सोने तारण कर्ज उपलब्ध",
      "पारदर्शक अटी व सोपी कागदपत्रे",
    ],
    eligibilityEn: [
      "Must be a member of Shivshahi Sahakari Patpedhi Maryadit, Mumbai",
      "Valid KYC and income proof",
    ],
    eligibilityMr: [
      "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईचे सभासद असणे आवश्यक",
      "वैध केवायसी आणि उत्पन्नाचा पुरावा",
    ],
    documentsEn: [
      "KYC: Aadhaar Card, PAN Card, Address Proof",
      "Income proof and recent bank statement",
    ],
    documentsMr: [
      "केवायसी: आधार कार्ड, पॅन कार्ड, पत्त्याचा पुरावा",
      "उत्पन्नाचा पुरावा व अलीकडील बँक स्टेटमेंट",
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
              <span>{isMr ? "कर्ज योजना तपशील" : "Loan Product Details"}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-5xl font-heading">
              {isMr ? loan.titleMr : loan.titleEn}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {isMr
                ? `${loan.interestRate} • ${loan.maxAmount} • ${loan.tenure}`
                : `${loan.interestRate} • ${loan.maxAmount} • ${loan.tenure}`}
            </p>
          </div>
        </section>

        {/* Loan Details Grid */}
        <section className="py-12 px-4 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Highlights Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-card rounded-2xl border shadow-sm text-center">
              <div>
                <span className="text-[11px] text-muted-foreground block">{isMr ? "व्याजदर" : "Interest Rate"}</span>
                <span className="text-base font-black text-primary font-heading">{loan.interestRate}</span>
              </div>
              <div className="sm:border-x">
                <span className="text-[11px] text-muted-foreground block">{isMr ? "कर्ज मर्यादा" : "Loan Limit"}</span>
                <span className="text-base font-black text-foreground font-heading">{loan.maxAmount}</span>
              </div>
              <div>
                <span className="text-[11px] text-muted-foreground block">{isMr ? "परतफेड मुदत" : "Tenure"}</span>
                <span className="text-base font-black text-amber-600 dark:text-amber-400 font-heading">{loan.tenure}</span>
              </div>
            </div>

            {/* Features */}
            <Card className="border-border shadow-sm bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold text-foreground font-heading">
                  {isMr ? "वैशिष्ट्ये व फायदे" : "Key Features & Benefits"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {(isMr ? loan.featuresMr : loan.featuresEn).map((f, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-foreground leading-relaxed">{f}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Eligibility & Documents */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border shadow-sm bg-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {isMr ? "पात्रता अटी" : "Eligibility Criteria"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  {(isMr ? loan.eligibilityMr : loan.eligibilityEn).map((el, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">• {el}</p>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-border shadow-sm bg-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    {isMr ? "आवश्यक कागदपत्रे" : "Required Documents"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  {(isMr ? loan.documentsMr : loan.documentsEn).map((doc, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">• {doc}</p>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <EmiCalculator />
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground shadow-xl border-none p-6 space-y-4">
              <h3 className="text-xl font-extrabold font-heading">
                {isMr ? "कर्जासाठी संपर्क साधा" : "Apply for This Loan"}
              </h3>
              <p className="text-xs leading-relaxed opacity-90">
                {isMr
                  ? "सध्याच्या व्याजदरासाठी आणि पात्रता तपासणीसाठी आजच कॉल किंवा व्हॉट्सॲप करा."
                  : "Call or WhatsApp our office for current interest rates and eligibility details."}
              </p>
              <div className="p-3 bg-white/10 rounded-xl space-y-1 text-xs">
                <p className="font-semibold">{SOCIETY_INFO.phonesDisplay}</p>
                <p className="text-[11px] opacity-90">{SOCIETY_INFO.email}</p>
              </div>
              <Link href="/contact_us" className="block">
                <Button variant="secondary" className="w-full font-bold text-xs">
                  {isMr ? "चौकशी फॉर्म भरा →" : "Send Inquiry →"}
                </Button>
              </Link>
            </Card>

            <Card className="p-6 border-border space-y-3 bg-card">
              <h4 className="font-bold text-sm text-foreground font-heading">
                {isMr ? "इतर कर्ज योजना" : "Other Loan Schemes"}
              </h4>
              <div className="space-y-2 text-xs">
                {LOAN_SCHEMES.filter((l) => l.slug !== slug).slice(0, 5).map((l) => (
                  <Link
                    key={l.slug}
                    href={`/loans/${l.slug}`}
                    className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors flex justify-between items-center"
                  >
                    <span>{isMr ? l.titleMr : l.titleEn}</span>
                    <span className="text-[11px] font-bold text-primary">→</span>
                  </Link>
                ))}
              </div>
            </Card>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
