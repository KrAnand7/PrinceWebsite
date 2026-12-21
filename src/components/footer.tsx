"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { SOCIETY_INFO } from "@/data/society-data";
import { ShivshahiLogo } from "./shivshahi-logo";

export function Footer() {
  const t = useTranslations("Footer");
  const navT = useTranslations("Nav");
  const locale = useLocale();
  const isMr = locale === "mr";

  return (
    <footer className="bg-muted/80 border-t border-border mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ShivshahiLogo size={48} className="rounded-full shadow-sm" />
              <div className="flex flex-col">
                <span className="font-extrabold text-sm text-primary font-heading">
                  {isMr ? SOCIETY_INFO.nameMr : SOCIETY_INFO.shortNameEn}
                </span>
                <span className="text-[11px] text-muted-foreground font-medium">
                  {isMr ? "स्थापना १९९१ • स्मार्ट पीपल स्मार्ट बँक" : "Est. 1991 • Smart People Smart Bank"}
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t("description")}
            </p>
            <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/15 text-xs text-primary font-medium space-y-1">
              <div className="font-semibold">{navT("registration")}</div>
              <div className="text-[11px] text-muted-foreground">
                {isMr ? "सर्व प्रकारची कर्जे आणि सोने तारण कर्ज उपलब्ध" : "All Types of Loan Available & Gold Loan"}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider font-heading">{t("quickLinks")}</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">{navT("home")}</Link></li>
              <li><Link href="/about_us" className="hover:text-primary transition-colors">{navT("overview")}</Link></li>
              <li><Link href="/directors" className="hover:text-primary transition-colors">{navT("directors")}</Link></li>
              <li><Link href="/branches" className="hover:text-primary transition-colors">{navT("branches")}</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">{navT("digitalServices")}</Link></li>
              <li><Link href="/annual_reports" className="hover:text-primary transition-colors">{navT("annualReports")}</Link></li>
              <li><Link href="/contact_us" className="hover:text-primary transition-colors">{navT("contact")}</Link></li>
            </ul>
          </div>

          {/* Col 3: Services & Schemes */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider font-heading">{t("services")}</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/loans/gold-loan" className="hover:text-primary transition-colors">{navT("goldLoan")}</Link></li>
              <li><Link href="/loans/personal-loan" className="hover:text-primary transition-colors">{navT("personalLoan")}</Link></li>
              <li><Link href="/deposits/fixed-deposit" className="hover:text-primary transition-colors">{navT("fixedDeposit")} (11%–12%)</Link></li>
              <li><Link href="/deposits/double-deposit-scheme" className="hover:text-primary transition-colors">{navT("doubleDeposit")}</Link></li>
              <li><Link href="/deposits/monthly-income-scheme" className="hover:text-primary transition-colors">{navT("monthlyIncome")} (10%–12.5%)</Link></li>
              <li><Link href="/deposits/recurring-deposit" className="hover:text-primary transition-colors">{navT("recurringDeposit")} (8%–12%)</Link></li>
              <li><Link href="/deposits/daily-deposit" className="hover:text-primary transition-colors">{navT("dailyDeposit")} (4%–10.5%)</Link></li>
              <li><Link href="/deposits/lakhpati-scheme" className="hover:text-primary transition-colors">{navT("lakhpatiScheme")}</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider font-heading">{t("contactInfo")}</h4>
            <div className="space-y-3 text-xs text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground flex items-center gap-1.5 mb-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
                  {isMr ? "नोंदणीकृत कार्यालय:" : "Registered Office:"}
                </p>
                <p className="leading-relaxed pl-3 text-[11px]">
                  {isMr ? SOCIETY_INFO.addressMr : SOCIETY_INFO.addressEn}
                </p>
              </div>

              <div className="pt-1 space-y-1.5 pl-3 text-[11px]">
                <p className="font-semibold text-foreground">
                  {isMr ? "मोबाईल / व्हॉट्सॲप:" : "Mobile / WhatsApp:"}
                </p>
                <p className="text-primary font-semibold">
                  {SOCIETY_INFO.phonesDisplay}
                </p>
                <p className="pt-1">
                  <span className="font-semibold text-foreground">{isMr ? "ईमेल:" : "Email:"}</span>{" "}
                  <a href={`mailto:${SOCIETY_INFO.email}`} className="hover:text-primary underline">
                    {SOCIETY_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-muted-foreground gap-4">
          <p>{t("copyright")}</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">{t("privacyPolicy")}</Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">{t("termsOfService")}</Link>
            <Link href="/contact_us" className="hover:text-primary transition-colors">{navT("contact")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
