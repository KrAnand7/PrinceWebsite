"use client";

import * as React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { SOCIETY_INFO } from "@/data/society-data";
import { ShivshahiLogo } from "./shivshahi-logo";

export function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const isMr = locale === "mr";
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-1.5 px-4 text-xs font-medium hidden sm:flex">
        <div className="max-w-[1400px] w-full mx-auto flex justify-between items-center px-4">
          <div className="flex items-center gap-3">
            <span className="bg-primary-foreground/20 px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wide">
              {t("registration")}
            </span>
            <span className="text-[11px] opacity-90 hidden md:inline">
              • {SOCIETY_INFO.taglineEn} • {isMr ? "स्थापना १९९१" : "Est. 1991"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/91${SOCIETY_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity text-[11px] font-semibold"
              >
                WhatsApp: {SOCIETY_INFO.whatsapp}
              </a>
              <span className="text-[11px] opacity-85 font-normal hidden lg:inline">
                • {isMr ? "हेल्पलाइन" : "Helpline"}: 9594691208
              </span>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={cn("w-full transition-all duration-300 border-b", isScrolled ? "bg-background/95 backdrop-blur-md shadow-md py-2" : "bg-background/90 backdrop-blur-sm py-3")}>
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <ShivshahiLogo
              size={48}
              className="rounded-full shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg leading-tight tracking-tight text-primary font-heading">
                {isMr ? "शिवशाही सहकारी पतपेढी" : "Shivshahi Patpedhi"}
              </span>
              <span className="text-[11px] text-muted-foreground font-medium hidden sm:inline">
                {isMr ? "मर्यादित, मुंबई (स्थापना १९९१)" : "Maryadit, Mumbai • Smart People Smart Bank"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/" />}>
                    {t("home")}
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* About Us Menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t("aboutUs")}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[460px] gap-2 p-3 grid-cols-2">
                      <ListItem href="/about_us" title={t("overview")}>
                        {isMr ? "१९९१ पासून विश्वासार्ह सहकारी सेवा." : "Registered in Mumbai since 1991."}
                      </ListItem>
                      <ListItem href="/directors" title={t("directors")}>
                        {isMr ? "संचालक मंडळाची माहिती." : "Board of Directors details."}
                      </ListItem>
                      <ListItem href="/services" title={t("digitalServices")}>
                        {isMr ? "ठेव संकलन व ग्राहक सेवा." : "Banking & member support services."}
                      </ListItem>
                      <ListItem href="/testimonials" title={t("testimonials")}>
                        {isMr ? "सभासदांचे अनुभव." : "Member experiences."}
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Loans Menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t("loans")}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[560px] gap-2 p-3 grid-cols-2">
                      <ListItem href="/loans/gold-loan" title={t("goldLoan")}>
                        {isMr ? "सोन्याच्या दागिन्यांवर तत्काळ कर्ज." : "Quick & secure loans against gold."}
                      </ListItem>
                      <ListItem href="/loans/personal-loan" title={t("personalLoan")}>
                        {isMr ? "सोप्या परतफेडीसह वैयक्तिक कर्ज." : "Flexible personal loans for members."}
                      </ListItem>
                      <ListItem href="/loans/daily-personal-loan" title={t("dailyPersonalLoan")}>
                        {isMr ? "व्यापाऱ्यांसाठी दैनंदिन कर्ज योजना." : "Daily repayment loans for traders."}
                      </ListItem>
                      <ListItem href="/loans/business-loans" title={t("businessLoans")}>
                        {isMr ? "खेळते भांडवल व दुकान विस्तार." : "Working capital & business growth."}
                      </ListItem>
                      <ListItem href="/loans/property-mortgage-loans" title={t("propertyMortgage")}>
                        {isMr ? "निवासी व व्यावसायिक मालमत्ता तारण." : "Loans against property valuation."}
                      </ListItem>
                      <ListItem href="/loans/home-loan" title={t("homeLoan")}>
                        {isMr ? "घर खरेदी, बांधकाम व नूतनीकरण." : "Home purchase & renovation loans."}
                      </ListItem>
                      <ListItem href="/loans/vehicle-loan" title={t("vehicleLoan")}>
                        {isMr ? "दुचाकी, चारचाकी व व्यावसायिक वाहने." : "New & used vehicle financing."}
                      </ListItem>
                      <div className="col-span-2 pt-2 border-t mt-1">
                        <Link href="/loans" className="text-xs font-semibold text-primary hover:underline flex items-center justify-between px-2">
                          {isMr ? "सर्व कर्ज योजना व ईएमआय कॅल्क्युलेटर पहा →" : "View All Loans & EMI Calculator →"}
                        </Link>
                      </div>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Deposits Menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t("deposits")}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[560px] gap-2 p-3 grid-cols-2">
                      <ListItem href="/deposits/fixed-deposit" title={t("fixedDeposit")}>
                        {isMr ? "१ वर्ष ११% • २ वर्षे ११.५% • ३ वर्षे १२%." : "1 Yr 11% • 2 Yr 11.5% • 3 Yr 12% P.Y."}
                      </ListItem>
                      <ListItem href="/deposits/double-deposit-scheme" title={t("doubleDeposit")}>
                        {isMr ? "विशेष FD: ६.६ वर्षांत रक्कम दुप्पट." : "Special FD doubles in 6.6 years."}
                      </ListItem>
                      <ListItem href="/deposits/monthly-income-scheme" title={t("monthlyIncome")}>
                        {isMr ? "दरमहा उत्पन्न: १०% ते १२.५% P.Y." : "Monthly payout: 10% to 12.5% P.Y."}
                      </ListItem>
                      <ListItem href="/deposits/recurring-deposit" title={t("recurringDeposit")}>
                        {isMr ? "₹५००/महिना पासून • ८% ते १२% P.Y." : "From ₹500/mo • 8% to 12% P.Y."}
                      </ListItem>
                      <ListItem href="/deposits/daily-deposit" title={t("dailyDeposit")}>
                        {isMr ? "₹५०/दिवस पासून • ४% ते १०.५% P.Y." : "From ₹50/day • 4% to 10.5% P.Y."}
                      </ListItem>
                      <ListItem href="/deposits/lakhpati-scheme" title={t("lakhpatiScheme")}>
                        {isMr ? "१ ते ६ वर्षांत ₹१,००,००० लक्ष्य." : "Target ₹1,00,000 in 1 to 6 years."}
                      </ListItem>
                      <div className="col-span-2 pt-2 border-t mt-1">
                        <Link href="/deposits" className="text-xs font-semibold text-primary hover:underline flex items-center justify-between px-2">
                          {isMr ? "सर्व ठेव योजना व अधिकृत व्याजदर तक्ते पहा →" : "View All Schemes & Rate Charts →"}
                        </Link>
                      </div>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Branches */}
                <NavigationMenuItem>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/branches" />}>
                    {t("branches")}
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Financials */}
                <NavigationMenuItem>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/annual_reports" />}>
                    {t("financials")}
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Contact */}
                <NavigationMenuItem>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/contact_us" />}>
                    {t("contact")}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <ThemeToggle />
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="icon" className="h-9 w-9 rounded-lg" aria-label="Open Menu" />}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[360px] overflow-y-auto">
                <SheetTitle className="text-left font-bold text-base font-heading text-primary flex items-center gap-2 pb-4 border-b">
                  <ShivshahiLogo size={36} className="rounded-full" />
                  {isMr ? "शिवशाही सहकारी पतपेढी" : "Shivshahi Patpedhi"}
                </SheetTitle>
                <div className="flex flex-col gap-4 py-6 text-sm">
                  <Link href="/" className="font-semibold px-2 py-1.5 rounded-md hover:bg-accent">{t("home")}</Link>

                  <div className="space-y-1">
                    <p className="font-bold text-xs uppercase tracking-wider text-muted-foreground px-2">{t("aboutUs")}</p>
                    <Link href="/about_us" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("overview")}</Link>
                    <Link href="/directors" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("directors")}</Link>
                    <Link href="/services" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("digitalServices")}</Link>
                    <Link href="/testimonials" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("testimonials")}</Link>
                  </div>

                  <div className="space-y-1">
                    <p className="font-bold text-xs uppercase tracking-wider text-muted-foreground px-2">{t("loans")}</p>
                    <Link href="/loans" className="block px-3 py-1 text-primary font-medium">{isMr ? "सर्व कर्ज योजना" : "All Loan Schemes"}</Link>
                    <Link href="/loans/gold-loan" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("goldLoan")}</Link>
                    <Link href="/loans/personal-loan" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("personalLoan")}</Link>
                    <Link href="/loans/business-loans" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("businessLoans")}</Link>
                    <Link href="/loans/home-loan" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("homeLoan")}</Link>
                    <Link href="/loans/vehicle-loan" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("vehicleLoan")}</Link>
                  </div>

                  <div className="space-y-1">
                    <p className="font-bold text-xs uppercase tracking-wider text-muted-foreground px-2">{t("deposits")}</p>
                    <Link href="/deposits" className="block px-3 py-1 text-primary font-medium">{isMr ? "सर्व ठेव योजना व तक्ते" : "All Schemes & Rate Charts"}</Link>
                    <Link href="/deposits/fixed-deposit" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("fixedDeposit")}</Link>
                    <Link href="/deposits/double-deposit-scheme" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("doubleDeposit")}</Link>
                    <Link href="/deposits/monthly-income-scheme" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("monthlyIncome")}</Link>
                    <Link href="/deposits/recurring-deposit" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("recurringDeposit")}</Link>
                    <Link href="/deposits/daily-deposit" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("dailyDeposit")}</Link>
                    <Link href="/deposits/lakhpati-scheme" className="block px-3 py-1 text-muted-foreground hover:text-foreground">{t("lakhpatiScheme")}</Link>
                  </div>

                  <Link href="/branches" className="font-semibold px-2 py-1.5 rounded-md hover:bg-accent">{t("branches")}</Link>
                  <Link href="/annual_reports" className="font-semibold px-2 py-1.5 rounded-md hover:bg-accent">{t("financials")}</Link>
                  <Link href="/contact_us" className="font-semibold px-2 py-1.5 rounded-md hover:bg-accent">{t("contact")}</Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function ListItem({ title, children, href }: { title: string; children: React.ReactNode; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="block select-none space-y-1 rounded-md p-2.5 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
      >
        <div className="text-xs font-semibold leading-none text-foreground">{title}</div>
        <p className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">{children}</p>
      </Link>
    </li>
  );
}
