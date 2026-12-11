import { useState, useEffect } from "react";
import { INK, LIME } from "@/components/creative2/style";
import { focusDark, focusLight } from "@/components/creative2/kit";
import { Link, useLocation } from "react-router-dom";
import { Mail, Target, FileText, Users, Home, BriefcaseBusiness, Search, Workflow, Repeat, BarChart3, Menu, ChevronDown, Sparkles } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const services = [
  {
    title: "Content Automation",
    description: "Videos, songs and posts in three languages, made with Claude Code. You approve every piece.",
    icon: Sparkles,
    href: "/content-automation",
  },
  {
    title: "Cold Email for SaaS",
    description: "Portfolio service page with outreach references, workflows, and execution examples.",
    icon: Mail,
    href: "/services/cold-email",
  },
  {
    title: "Meta Ads for SaaS",
    description: "Portfolio service page with paid social references, creative tests, and dashboards.",
    icon: Target,
    href: "/services/meta-ads",
  },
  {
    title: "Landing Page Conversion",
    description: "Portfolio service page with page rebuilds, UX references, and conversion examples.",
    icon: FileText,
    href: "/services/landing-page",
  },
  {
    title: "Community Management",
    description: "Engage where your users are already talking: useful content, rituals and pro-growth moderation.",
    icon: Users,
    href: "/creative/community-management",
  },
];

const navLinks = [
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "Folio", href: "/creative" },
];

const caseStudies = [
  {
    title: "All Case Studies",
    description: "Browse the full SaaS growth portfolio.",
    icon: BriefcaseBusiness,
    href: "/case-studies",
  },
  {
    title: "Shipzzer",
    description: "SEO architecture and cold email for a freight forwarding SaaS.",
    icon: Search,
    href: "/case-study/shipzzer",
  },
  {
    title: "Screenplay",
    description: "From confusing AI tool to guided product funnel.",
    icon: Workflow,
    href: "/case-study/screenplay",
  },
  {
    title: "Zembra",
    description: "SaaS rebrand and outbound revamp that drove 4× revenue.",
    icon: Repeat,
    href: "/case-study/zembra",
  },
  {
    title: "Pubrella",
    description: "Landing page positioning and CRO for 3× conversion.",
    icon: BarChart3,
    href: "/case-study/pubrella",
  },
];

/* Dropdown panels in the creative-2 charte: cream card, ink text, ink chip with a lime icon. */
const panel = "max-w-[calc(100vw-24px)] rounded-2xl border border-black/10 bg-[#f4f3ee] p-2 text-[#0e0e0e] shadow-[0_24px_60px_-20px_#0008] font-body";
const panelItem = `group flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors hover:bg-white/80 ${focusLight}`;
const Chip = ({ icon: Icon }: { icon: typeof Mail }) => (
  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg" style={{ background: INK }} aria-hidden="true">
    <Icon className="h-4 w-4" style={{ color: LIME }} />
  </span>
);
const PanelText = ({ title, description }: { title: string; description: string }) => (
  <div className="min-w-0 flex-1">
    <p className="text-sm font-bold group-hover:underline group-hover:decoration-[#c6f432] group-hover:decoration-2 group-hover:underline-offset-4">{title}</p>
    <p className="mt-0.5 text-xs leading-relaxed" style={{ color: "#444" }}>{description}</p>
  </div>
);

const Navigation = ({ variant = "default" }: { variant?: "default" | "blog" }) => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [caseStudiesOpen, setCaseStudiesOpen] = useState(false);

  const isInternalPage = location.pathname !== "/";
  // The blog runs on ivory: a flat, full-width bar instead of the floating dark pill.
  const light = variant === "blog";
  const idle = light ? "text-body-light-strong hover:text-heading-light" : "text-white/70 hover:text-white";
  const idleIcon = light ? "text-body-light-strong hover:text-heading-light" : "text-white/70 hover:text-[#c6f432]";
  const activeTone = light ? "text-heading-light" : "text-white";
  const sep = light ? "bg-border-light" : "bg-white/15";
  const focusRing = light ? focusLight : focusDark;

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/" || !("IntersectionObserver" in window)) return;

    const sections = ["services", "how-it-works", "experience"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header>
    <nav
      aria-label="Primary navigation"
      className={
        light
          ? "fixed inset-x-0 top-0 z-50 border-b border-border-light bg-background-light/95 backdrop-blur"
          : "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 opacity-100 translate-y-0 max-w-[calc(100vw-16px)]"
      }
    >
      <div
        className={
          light
            ? "mx-auto flex h-14 max-w-[1240px] items-center px-2 sm:px-4"
            : "flex items-center rounded-full border border-white/10 bg-[#0e0e0e]/95 px-2 py-2 font-body shadow-[0_12px_40px_-12px_#0009] backdrop-blur-xl"
        }
      >
        {/* Home button for internal pages */}
        {isInternalPage && (
          <>
            <Link
              to="/"
              className={`rounded-full px-3 py-1.5 ${idleIcon} transition-colors ${focusRing}`}
              aria-label="Home"
            >
              <Home className="w-4 h-4" />
              <span className="sr-only">Home</span>
            </Link>
            <div className={`w-px h-4 ${sep} mx-1`} />
          </>
        )}

        {/* Services Dropdown — desktop */}
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent ${focusRing} ${
                  activeSection === "services"
                    ? activeTone
                    : idle
                }`}
              >
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="data-[state=open]:animate-dropdown-in data-[state=closed]:animate-dropdown-out">
                <ul className={`w-[340px] ${panel}`}>
                  {services.map((service) => (
                    <li key={service.title}>
                      <Link
                        to={service.href}
                        aria-current={location.pathname === service.href ? "page" : undefined}
                        className={`${panelItem} ${location.pathname === service.href ? "bg-white/70" : ""}`}
                      >
                        <Chip icon={service.icon} />
                        <PanelText title={service.title} description={service.description} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className={`w-px h-4 ${sep} mx-1`} />

        {/* Case Studies Dropdown — desktop */}
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent ${focusRing} ${
                  location.pathname.startsWith("/case-study") || location.pathname === "/case-studies"
                    ? activeTone
                    : idle
                }`}
              >
                Case Studies
              </NavigationMenuTrigger>
              <NavigationMenuContent className="data-[state=open]:animate-dropdown-in data-[state=closed]:animate-dropdown-out">
                <ul className={`w-[340px] ${panel}`}>
                  {caseStudies.map((study) => (
                    <li key={study.href}>
                      <Link
                        to={study.href}
                        aria-current={location.pathname === study.href ? "page" : undefined}
                        className={`${panelItem} ${location.pathname === study.href ? "bg-white/70" : ""}`}
                      >
                        <Chip icon={study.icon} />
                        <PanelText title={study.title} description={study.description} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Blog / Pricing / Folio — desktop only */}
        <div className="hidden sm:flex items-center">
          <div className={`w-px h-4 ${sep} mx-1`} />
          {navLinks.map((link, index) => {
            const active =
              location.pathname === link.href ||
              location.pathname.startsWith(`${link.href}/`) ||
              (light && link.href === "/blog");
            return (
            <div key={link.href} className="flex items-center">
              <Link
                to={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${focusRing} ${
                  active
                    ? light
                      ? "text-heading-light underline decoration-[#c6f432] decoration-2 underline-offset-[6px]"
                      : "text-white underline decoration-[#c6f432] decoration-2 underline-offset-[6px]"
                    : idle
                }`}
              >
                {link.label}
              </Link>
              {index < navLinks.length - 1 && (
                <div className={`w-px h-4 ${sep} mx-1`} />
              )}
            </div>
            );
          })}
        </div>

        {/* Hamburger — mobile only */}
        <div className="sm:hidden flex items-center">
          <div className={`w-px h-4 ${sep} mx-1`} />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className={`rounded-full px-3 py-1.5 ${idleIcon} transition-colors ${focusRing}`}
                aria-label="Open navigation menu"
              >
                <Menu className="w-4 h-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto border-l border-black/10 bg-[#f4f3ee] p-0 font-body text-[#0e0e0e]">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>

              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="border-b border-black/10 px-6 py-5">
                  <Link
                    to="/"
                    className={`rounded-sm text-base font-extrabold tracking-tight ${focusLight}`}
                  >
                    Your SaaS Growth
                  </Link>
                </div>

                {/* Nav content */}
                <nav aria-label="Mobile navigation" className="flex-1 px-4 py-4 space-y-1">

                  {/* Services section */}
                  <button
                    onClick={() => setServicesOpen((v) => !v)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold transition-colors hover:bg-white/70 ${focusLight}`}
                    aria-expanded={servicesOpen}
                  >
                    Services
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="pl-3 space-y-0.5">
                      {services.map((service) => (
                        <Link
                          key={service.href}
                          to={service.href}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-white/70 ${focusLight}`}
                        >
                          <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md" style={{ background: INK }} aria-hidden="true"><service.icon className="h-3.5 w-3.5" style={{ color: LIME }} /></span>
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Case Studies section */}
                  <button
                    onClick={() => setCaseStudiesOpen((v) => !v)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold transition-colors hover:bg-white/70 ${focusLight}`}
                    aria-expanded={caseStudiesOpen}
                  >
                    Case Studies
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${caseStudiesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {caseStudiesOpen && (
                    <div className="pl-3 space-y-0.5">
                      {caseStudies.map((study) => (
                        <Link
                          key={study.href}
                          to={study.href}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-white/70 ${focusLight}`}
                        >
                          <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md" style={{ background: INK }} aria-hidden="true"><study.icon className="h-3.5 w-3.5" style={{ color: LIME }} /></span>
                          {study.title}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="my-2 h-px bg-black/10" />

                  {/* Blog / Pricing / Folio */}
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-bold transition-colors hover:bg-white/70 ${focusLight}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* CTA */}
                <div className="border-t border-black/10 px-4 py-5">
                  <Link
                    to="/book"
                    className={`block w-full rounded-full px-4 py-3 text-center text-sm font-bold text-white transition-transform hover:-translate-y-0.5 ${focusLight}`}
                    style={{ background: INK }}
                  >
                    Book a GTM Audit
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
    </header>
  );
};

export default Navigation;
