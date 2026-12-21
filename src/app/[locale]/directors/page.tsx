"use client";

import React from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DIRECTORS, SOCIETY_INFO } from "@/data/society-data";

export default function DirectorsPage() {
  const t = useTranslations("About");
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
              {t("directorsTitle")}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("directorsSubtitle")}
            </p>
          </div>
        </section>

        {/* Leadership Grid or Pending Notice */}
        <section className="py-16 px-4 max-w-6xl mx-auto">
          {DIRECTORS.length === 0 ? (
            <Card className="max-w-2xl mx-auto p-10 text-center space-y-4 border-dashed border-2 border-primary/25 bg-card">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto text-3xl">
                👥
              </div>
              <h2 className="text-xl font-bold text-foreground font-heading">
                {isMr ? "संचालक मंडळाची माहिती लवकरच येत आहे" : "Board of Directors Details Coming Soon"}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isMr
                  ? "शिवशाही सहकारी पतपेढी मर्यादित, मुंबईच्या संचालक मंडळाची नावे, पदनामे आणि छायाचित्रे लवकरच येथे अद्ययावत केली जातील."
                  : "Official names, designations, and photographs of the Board of Directors of Shivshahi Sahakari Patpedhi Maryadit, Mumbai will be updated once submitted."}
              </p>
              <Link href="/contact_us">
                <Button className="text-xs font-bold mt-2">
                  {isMr ? "आमच्याशी संपर्क साधा →" : "Contact Our Office →"}
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DIRECTORS.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all border-border group bg-card">
                  <div className="relative h-64 w-full overflow-hidden bg-muted flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.nameEn}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="inline-block px-2 py-0.5 rounded bg-primary/90 text-[10px] font-bold tracking-wider uppercase mb-1">
                        {isMr ? item.designationMr : item.designationEn}
                      </span>
                      <h4 className="text-base font-bold font-heading leading-tight">
                        {isMr ? item.nameMr : item.nameEn}
                      </h4>
                    </div>
                  </div>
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
