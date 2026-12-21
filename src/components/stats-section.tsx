"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const StatCard = ({ icon, valueStr, label, delay }: { icon: React.ReactNode; valueStr: string; label: string; delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="bg-background/60 backdrop-blur-md border-primary/10 shadow-sm hover:shadow-md transition-shadow h-full">
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div className="mb-4 p-3 rounded-2xl bg-primary/10 text-primary">
            {icon}
          </div>
          <h3 className="text-3xl font-bold text-foreground mb-1 tracking-tight">{valueStr}</h3>
          <p className="text-muted-foreground font-medium text-sm">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Exact brochure values on ₹1,00,000 deposit
const fdsMaturityData = [
  { tenure: "1 Yr (11%)", value: 111000 },
  { tenure: "2 Yr (11.5%)", value: 123000 },
  { tenure: "3 Yr (12%)", value: 136000 },
];

const misMonthlyData = [
  { tenure: "1 Yr (10%)", value: 833 },
  { tenure: "2 Yr (11%)", value: 917 },
  { tenure: "3 Yr (12%)", value: 1000 },
  { tenure: "4 Yr (12.5%)", value: 1042 },
];

export function StatsSection() {
  const t = useTranslations("Stats");

  const stats = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>,
      value: t("membersValue"),
      labelKey: "members"
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>,
      value: t("depositsValue"),
      labelKey: "deposits"
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
      value: t("loansValue"),
      labelKey: "loans"
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>,
      value: t("branchesValue"),
      labelKey: "branches"
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
      value: t("yearsValue"),
      labelKey: "years"
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>,
      value: t("satisfactionValue"),
      labelKey: "satisfaction"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-heading">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground italic">
            {t("subtitle")}
          </p>
        </div>

        {/* Grid Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, i) => (
            <StatCard
              key={i}
              icon={stat.icon}
              valueStr={stat.value}
              label={t(stat.labelKey)}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Brochure Return Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Card className="shadow-lg border-none bg-white dark:bg-slate-900 overflow-hidden h-full">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-100">{t("depositGrowth")}</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={fdsMaturityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                      <XAxis dataKey="tenure" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                      <YAxis domain={[100000, 145000]} axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                      <Tooltip formatter={(v) => `₹${Number(v || 0).toLocaleString("en-IN")}`} />
                      <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card className="shadow-lg border-none bg-white dark:bg-slate-900 overflow-hidden h-full">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-100">{t("loanGrowth")}</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={misMonthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                      <XAxis dataKey="tenure" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                      <YAxis domain={[700, 1100]} axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
                      <Tooltip formatter={(v) => `₹${Number(v || 0).toLocaleString("en-IN")}/mo`} />
                      <Bar dataKey="value" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
