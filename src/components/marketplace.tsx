import { useMemo, useState, type ReactNode } from "react";
import { LiveProviderProfile } from "@/components/service-requests";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserRound,
  X,
  Crown,
} from "lucide-react";

import heroImage from "@/assets/serviconnect-hero.jpg";
import serviceConnectHubLogo from "@/assets/serviceconnecthub-logo.webp.asset.json";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth-provider";
import {
  blogPosts,
  categories,
  experienceFilters,
  getCategoryBySlug,
  priceRanges,
  ratingFilters,
  getBlogPostBySlug,
} from "@/lib/marketplace-data";
import { ALL_LGAS, ALL_NIGERIA, NIGERIA_STATES, lgasForState, resolveState, stateLabel } from "@/lib/nigeria-locations";
import {
  availabilityFilterOptions,
  availabilityLabels,
  formatProviderPrice,
  providerInitials,
  rankPublicProviders,
  usePublicProviders,
  type PublicProvider,
} from "@/lib/public-providers";


export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="ServiceConnectHub home"
      className={`inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${inverse ? "bg-white p-1.5 shadow-sm" : ""}`}
    >
      <img
        src={serviceConnectHubLogo.url}
        alt="ServiceConnectHub — Connecting People. Empowering Professionals."
        width={1080}
        height={1080}
        loading={inverse ? "lazy" : "eager"}
        fetchPriority={inverse ? "auto" : "high"}
        decoding="async"
        className={`aspect-square object-contain ${inverse ? "size-32 md:size-36" : "size-20 md:size-24"}`}
      />
    </Link>
  );
}

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { user, dashboardPath } = useAuth();
  return <header className="border-b border-sand-deep/70 bg-cream/95 backdrop-blur-sm">
    <div className="page-shell flex min-h-[96px] items-center justify-between gap-3 py-2 md:gap-6">
      <Logo />
      <nav className="hidden items-center gap-7 text-sm font-medium text-muted-warm xl:flex" aria-label="Primary navigation">
        <Link to="/services" activeProps={{ className: "text-brand" }} className="transition-colors hover:text-brand">Services</Link>
        <Link to="/service-categories" activeProps={{ className: "text-brand" }} className="transition-colors hover:text-brand">Categories</Link>
        <Link to="/directory" search={{ service: "", location: "" }} activeProps={{ className: "text-brand" }} className="transition-colors hover:text-brand">Find a pro</Link>
        <Link to="/how-it-works" activeProps={{ className: "text-brand" }} className="transition-colors hover:text-brand">How it works</Link>
        <Link to="/about" activeProps={{ className: "text-brand" }} className="transition-colors hover:text-brand">About</Link>
      </nav>
      <div className="hidden items-center gap-3 md:flex">
         {user ? <Button asChild variant="brand" className="rounded-full"><Link to={dashboardPath}><UserRound />Dashboard</Link></Button> : <><Button asChild variant="ghost" className="rounded-full text-brand"><Link to="/auth" search={{ mode: "login", role: "client" }}>Sign in</Link></Button><Button asChild variant="brand" className="rounded-full"><Link to="/auth" search={{ mode: "signup", role: "client" }}>Join SERVICONNECT</Link></Button></>}
      </div>
      <Button variant="ghost" size="icon" className="text-brand xl:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</Button>
    </div>
      {open && <div className="border-t border-sand-deep/70 px-5 py-4 xl:hidden"><nav className="page-shell flex flex-col gap-4 text-sm font-medium text-muted-warm"><Link to="/services" onClick={() => setOpen(false)}>Services</Link><Link to="/service-categories" onClick={() => setOpen(false)}>Service categories</Link><Link to="/directory" search={{ service: "", location: "" }} onClick={() => setOpen(false)}>Find a pro</Link><Link to="/how-it-works" onClick={() => setOpen(false)}>How it works</Link><Link to="/about" onClick={() => setOpen(false)}>About</Link><Link to="/blog" onClick={() => setOpen(false)}>Journal</Link>{user ? <Link to={dashboardPath} onClick={() => setOpen(false)} className="text-terracotta-deep">Go to dashboard</Link> : <Link to="/auth" search={{ mode: "login", role: "client" }} onClick={() => setOpen(false)} className="text-terracotta-deep">Sign in or join</Link>}</nav></div>}
  </header>;
}

export function PublicFooter() {
  return <footer className="border-t border-sand-deep bg-brand text-primary-foreground"><div className="page-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]"><div><Logo inverse /><p className="mt-5 max-w-xs text-sm leading-7 text-primary-foreground/70">Find trusted professionals. Get things done. Serving all 36 states and the FCT.</p><p className="mt-6 text-xs text-primary-foreground/50">© 2026 SERVICONNECT. Phase 1 marketplace foundation.</p></div><div><p className="font-display text-lg">Explore</p><nav className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/70"><Link to="/services">Services</Link><Link to="/service-categories">Categories</Link><Link to="/directory" search={{ service: "", location: "" }}>Find a pro</Link><Link to="/how-it-works">How it works</Link></nav></div><div><p className="font-display text-lg">Company</p><nav className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/70"><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/faq">FAQ</Link></nav></div><div><p className="font-display text-lg">For professionals</p><nav className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/70"><Link to="/auth" search={{ mode: "signup", role: "provider" }}>Become a provider</Link><Link to="/blog">Insights</Link><span className="flex items-center gap-2"><ShieldCheck className="size-4 text-amber" />Verified marketplace</span></nav></div></div></footer>;
}

export function PublicLayout({ children }: { children: ReactNode }) { return <div className="min-h-screen bg-cream text-ink"><PublicHeader />{children}<PublicFooter /></div>; }

export function SearchPanel({ compact = false, idPrefix = "hero", initialService = "", initialLocation = "" }: { compact?: boolean; idPrefix?: string; initialService?: string; initialLocation?: string }) {
  const navigate = useNavigate();
  const [service, setService] = useState(initialService);
  const [location, setLocation] = useState(() => resolveState(initialLocation));
  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate({ to: "/search-results", search: { service: service.trim(), location } });
  };
  const serviceListId = `${idPrefix}-service-list`;
  const fieldClass = "flex h-12 items-center gap-3 rounded-2xl bg-cream px-4 ring-1 ring-sand-deep/70 focus-within:ring-terracotta";
  const inputClass = "min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted-warm";
  return <form onSubmit={search} role="search" aria-label="Search for a service" className={`rounded-3xl bg-primary-foreground p-4 shadow-soft ring-1 ring-sand-deep/60 md:p-5 ${compact ? "md:flex md:items-end md:gap-3" : ""}`}>
    <div className={compact ? "flex-1" : ""}>
      <label htmlFor={`${idPrefix}-service`} className="mb-2 block text-[10px] font-bold uppercase tracking-[0.17em] text-amber">What do you need?</label>
      <div className={fieldClass}><Search className="size-4 shrink-0 text-terracotta" aria-hidden="true" /><input id={`${idPrefix}-service`} name="service" type="search" list={serviceListId} autoComplete="off" value={service} onChange={(event) => setService(event.target.value)} className={inputClass} placeholder="Solar, mechanic, tutor…" /></div>
      <datalist id={serviceListId}>{categories.map((category) => <option key={category.slug} value={category.name} />)}</datalist>
    </div>
    <div className={`mt-3 ${compact ? "md:mt-0 md:w-[220px]" : ""}`}>
      <label htmlFor={`${idPrefix}-location`} className="mb-2 block text-[10px] font-bold uppercase tracking-[0.17em] text-amber">Location</label>
      <div className={fieldClass}><MapPin className="size-4 shrink-0 text-terracotta" aria-hidden="true" /><select id={`${idPrefix}-location`} name="location" value={location} onChange={(event) => setLocation(event.target.value)} className={`${inputClass} cursor-pointer`}><option value="">{ALL_NIGERIA}</option>{NIGERIA_STATES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
    </div>
    <Button type="submit" variant="terracotta" size="xl" className={`mt-3 h-12 w-full rounded-2xl text-base ${compact ? "md:mt-0 md:w-auto" : ""}`}>Search <ArrowRight aria-hidden="true" /></Button>
    {!compact && <div className="mt-4 flex flex-wrap items-center gap-2"><span className="text-[11px] font-semibold uppercase tracking-wide text-muted-warm">Popular:</span>{["Plumbing", "Education & Tutoring", "Automotive Services", "Solar & Energy"].map((name) => <button type="button" key={name} onClick={() => setService(name)} className="rounded-full bg-sand px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-sand-deep">{name}</button>)}</div>}
  </form>;
}

function CategoryCard({ category }: { category: (typeof categories)[number] }) { const Icon = category.icon; return <Link to="/service-categories/$slug" params={{ slug: category.slug }} className="group rounded-2xl bg-primary-foreground p-4 ring-1 ring-sand-deep/60 transition-all hover:-translate-y-1 hover:shadow-lift"><span className="grid size-11 place-items-center rounded-xl bg-sand text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-primary-foreground"><Icon className="size-5" /></span><span className="mt-3 block font-display text-[16px] font-semibold leading-tight text-brand">{category.name}</span><span className="mt-1 block text-xs leading-5 text-muted-warm">{category.note}</span><span className="mt-2 block text-[11px] font-semibold uppercase tracking-wide text-muted-warm">{category.subcategories.length} services</span></Link>; }

export function CategoryDetailPage({ slug }: { slug: string }) { const category = getCategoryBySlug(slug); if (!category) return <PublicLayout><main className="page-shell py-20 text-center"><h1 className="font-display text-4xl font-semibold text-brand">Category not found</h1><p className="mt-3 text-sm text-muted-warm">This service category does not exist yet.</p><Button asChild variant="terracotta" className="mt-6 rounded-full"><Link to="/service-categories">Browse all categories <ArrowRight /></Link></Button></main></PublicLayout>; const Icon = category.icon; const providersQuery = usePublicProviders(); const categoryProviders = (providersQuery.data ?? []).filter((provider) => provider.categorySlug === slug); return <PublicLayout><main><section className="bg-sand py-12 md:py-16"><div className="page-shell"><Link to="/service-categories" className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-deep hover:underline"><ArrowRight className="size-3.5 rotate-180" /> All categories</Link><div className="mt-5 flex items-start gap-4"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary-foreground text-terracotta ring-1 ring-sand-deep/60"><Icon className="size-7" /></span><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Service category</p><h1 className="mt-1 font-display text-4xl font-semibold leading-tight text-brand md:text-6xl">{category.name}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-warm md:text-base">{category.description}</p></div></div></div></section><section className="page-shell py-10 md:py-14"><h2 className="font-display text-2xl font-semibold text-brand md:text-3xl">Services in {category.name}</h2><p className="mt-2 text-sm text-muted-warm">Choose a service to compare professionals.</p><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{category.subcategories.map((sub) => <Link key={sub} to="/search-results" search={{ service: sub, location: "" }} className="group flex items-center justify-between rounded-2xl bg-primary-foreground px-5 py-4 ring-1 ring-sand-deep/60 transition-all hover:-translate-y-0.5 hover:shadow-lift"><span className="font-display text-[15px] font-semibold text-brand">{sub}</span><ChevronRight className="size-4 text-terracotta transition-transform group-hover:translate-x-0.5" /></Link>)}</div></section><section className="page-shell pb-14 md:pb-20"><div className="flex items-end justify-between gap-4"><h2 className="font-display text-2xl font-semibold text-brand md:text-3xl">Professionals in {category.name}</h2><Button asChild variant="link" className="text-terracotta-deep"><Link to="/directory" search={{ service: category.name, location: "" }}>Full directory <ArrowRight /></Link></Button></div>{categoryProviders.length > 0 ? <div className="mt-6 grid gap-3 lg:grid-cols-2">{categoryProviders.map((provider) => <ProviderCard provider={provider} key={provider.id} />)}</div> : <div className="mt-6 rounded-3xl bg-primary-foreground p-8 text-center ring-1 ring-sand-deep/70"><p className="text-sm text-muted-warm">Professionals for this category are being onboarded and verified — check back soon.</p></div>}</section></main></PublicLayout>; }

function ProviderCard({ provider }: { provider: PublicProvider }) { return <Link to="/providers/$id" params={{ id: provider.id }} className="group flex min-w-0 gap-4 rounded-3xl bg-primary-foreground p-4 ring-1 ring-sand-deep/60 transition-all hover:-translate-y-1 hover:shadow-lift"><span className="grid size-[76px] shrink-0 place-items-center rounded-2xl bg-sand font-display text-2xl font-semibold text-terracotta-deep" aria-hidden="true">{providerInitials(provider.name)}</span><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5"><h3 className="min-w-0 truncate font-display text-[17px] font-semibold text-brand">{provider.name}</h3>{provider.verified && <ShieldCheck className="size-4 shrink-0 text-accent-green" aria-label="Verified provider" />}{provider.featured && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-terracotta-deep"><Crown className="size-3" aria-hidden />Featured</span>}</div><p className="mt-0.5 text-sm text-ink/80">{provider.profession}</p></div><span className="shrink-0 text-right"><span className="block text-[10px] uppercase tracking-wide text-muted-warm">from</span><span className="font-display text-[16px] font-semibold text-brand">{formatProviderPrice(provider.price)}</span></span></div><div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-warm">{provider.reviews > 0 ? <><span className="flex items-center gap-1 font-semibold text-amber"><Star className="size-3.5 fill-current" />{provider.rating.toFixed(1)}</span><span>({provider.reviews})</span><span>·</span></> : <><span className="font-semibold text-terracotta-deep">New on SERVICONNECT</span><span>·</span></>}<span>{provider.location}</span></div><div className="mt-3 flex items-center justify-between border-t border-sand-deep/60 pt-3 text-xs"><span className="flex items-center gap-1.5 text-accent-green"><Clock3 className="size-3.5" />{availabilityLabels[provider.availabilityStatus]}</span><span className="font-semibold text-terracotta-deep group-hover:underline">View profile <ChevronRight className="inline size-3" /></span></div></div></Link>; }

function ProvidersEmptyState({ title, body }: { title: string; body: string }) {
  return <div className="mt-6 rounded-3xl bg-primary-foreground p-8 text-center ring-1 ring-sand-deep/70">
    <Sparkles className="mx-auto size-8 text-terracotta" />
    <h2 className="mt-4 font-display text-2xl font-semibold text-brand">{title}</h2>
    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-warm">{body}</p>
    <Button asChild variant="terracotta" className="mt-6 rounded-full"><Link to="/auth" search={{ mode: "signup", role: "provider" }}>Become a provider <ArrowRight /></Link></Button>
  </div>;
}

export function HomePage() {
  const providersQuery = usePublicProviders();
  const featured = rankPublicProviders(providersQuery.data ?? []).slice(0, 3);
  return <PublicLayout><main><section className="page-shell grid gap-8 pb-14 pt-7 md:grid-cols-[1.02fr_0.98fr] md:items-end md:gap-12 md:pb-24 md:pt-12"><div className="order-2 md:order-1"><p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-deep">All 36 states · FCT</p><h1 className="mt-4 max-w-xl font-display text-[clamp(2.65rem,8vw,5.4rem)] font-semibold leading-[0.98] tracking-tight text-brand">Find trusted professionals near you.</h1><p className="mt-5 max-w-lg text-base leading-7 text-muted-warm md:text-lg">Reliable tutors, mechanics, electricians, solar installers and plumbers — connected to your street.</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="terracotta" size="xl" className="rounded-full"><Link to="/directory" search={{ service: "", location: "" }}>Find a service <ArrowRight /></Link></Button><Button asChild variant="brand" size="xl" className="rounded-full"><Link to="/auth" search={{ mode: "signup", role: "provider" }}>Become a provider</Link></Button></div></div><div className="order-1 md:order-2"><div className="overflow-hidden rounded-[2rem] bg-sand-deep shadow-soft"><img src={heroImage} alt="A trusted electrician standing outside an Abuja home at golden hour" width={1200} height={900} className="aspect-[1.18] w-full object-cover md:aspect-[1.05]" /></div><div className="relative z-10 -mt-8 px-4 md:-mt-10 md:px-7"><SearchPanel /></div></div></section><section className="bg-primary-foreground py-14 md:py-20"><div className="page-shell"><div className="flex items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">One marketplace, every trade</p><h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-brand md:text-4xl">Browse services</h2><p className="mt-2 text-sm text-muted-warm md:text-base">Twelve trades, one trusted marketplace.</p></div><Button asChild variant="link" className="hidden text-terracotta-deep sm:inline-flex"><Link to="/services">View all <ArrowRight /></Link></Button></div><div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">{categories.map((category) => <CategoryCard key={category.slug} category={category} />)}</div></div></section><section className="page-shell py-14 md:py-20"><div className="flex items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">Verified, reviewed, near you</p><h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-brand md:text-4xl">Featured pros</h2></div><Button asChild variant="link" className="text-terracotta-deep"><Link to="/directory" search={{ service: "", location: "" }}>See all <ArrowRight /></Link></Button></div>{featured.length > 0 ? <div className="mt-7 grid gap-3 lg:grid-cols-2">{featured.map((provider) => <ProviderCard provider={provider} key={provider.id} />)}</div> : <ProvidersEmptyState title="Our first professionals are on the way." body="We are verifying and onboarding trusted professionals across Nigeria right now. Check back soon — or join as a provider and be among the first listed." />}</section><section className="page-shell pb-14 md:pb-20"><div className="grid overflow-hidden rounded-[2rem] bg-brand text-primary-foreground md:grid-cols-[1.2fr_0.8fr]"><div className="relative p-7 md:p-12"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">For providers</p><h2 className="mt-3 max-w-md font-display text-4xl font-semibold leading-tight">Grow your business with trust on your side.</h2><p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/70">Create a professional profile, show your work, and meet clients who are ready to get things done.</p><Button asChild variant="terracotta" size="xl" className="mt-7 rounded-full"><Link to="/auth" search={{ mode: "signup", role: "provider" }}>Become a provider <ArrowRight /></Link></Button></div><div className="hidden bg-brand-soft p-8 md:block"><div className="flex h-full flex-col justify-end rounded-[1.5rem] border border-primary-foreground/10 p-7"><Award className="size-8 text-amber" /><p className="mt-12 font-display text-2xl">Be known for the work you do best.</p><p className="mt-3 text-sm leading-6 text-primary-foreground/60">Verification, availability and reviews help the right clients find you faster.</p></div></div></div></section><section className="bg-sand py-12 md:py-16"><div className="page-shell grid gap-5 md:grid-cols-3"><div className="rounded-2xl bg-primary-foreground/70 p-5"><ShieldCheck className="size-6 text-accent-green" /><h3 className="mt-4 font-display text-xl font-semibold text-brand">Verified providers</h3><p className="mt-2 text-sm leading-6 text-muted-warm">Clear signals help you choose with confidence.</p></div><div className="rounded-2xl bg-primary-foreground/70 p-5"><MapPin className="size-6 text-terracotta" /><h3 className="mt-4 font-display text-xl font-semibold text-brand">Professionals nearby</h3><p className="mt-2 text-sm leading-6 text-muted-warm">Find skilled people who know your area and can get to you.</p></div><div className="rounded-2xl bg-primary-foreground/70 p-5"><Star className="size-6 fill-amber text-amber" /><h3 className="mt-4 font-display text-xl font-semibold text-brand">Real reviews</h3><p className="mt-2 text-sm leading-6 text-muted-warm">Compare ratings, experience and starting prices in one place.</p></div></div></section></main></PublicLayout>;
}

export function ServicesPage() { return <PublicLayout><main className="page-shell py-12 md:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">The SERVICONNECT catalogue</p><h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-brand md:text-7xl">The right person for the work ahead.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted-warm md:text-lg">From everyday home fixes to creative projects, discover trusted services across Nigeria.</p><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.slug} category={category} />)}</div></main></PublicLayout>; }

export function ServiceCategoriesPage() { return <PublicLayout><main><section className="bg-sand py-12 md:py-20"><div className="page-shell"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Service categories</p><h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-brand md:text-7xl">A clear place to start.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted-warm md:text-lg">Explore the kinds of help people are finding across Nigeria, then compare professionals serving your area.</p></div></section><section className="page-shell py-12 md:py-20"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.slug} category={category} />)}</div><div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand p-7 text-primary-foreground md:flex-row md:items-center md:p-9"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">Not sure where to begin?</p><h2 className="mt-2 font-display text-3xl font-semibold">Search the full provider directory.</h2></div><Button asChild variant="terracotta" size="xl" className="rounded-full"><Link to="/directory" search={{ service: "", location: "" }}>Browse all providers <ArrowRight /></Link></Button></div></section></main></PublicLayout>; }

export function SearchResultsPage({ service = "", location = "" }: { service?: string | undefined; location?: string | undefined }) { const [sort, setSort] = useState("Recommended"); const providersQuery = usePublicProviders(); const query = service.trim(); const aliases = query.toLowerCase().replace(/&/g, "and").split(/\s+/).filter((word) => !["and", "services", "service"].includes(word)); const stateValue = resolveState(location); const matches = (providersQuery.data ?? []).filter((provider) => !stateValue || provider.state === stateValue).filter((provider) => aliases.length === 0 || aliases.some((word) => { const haystack = `${provider.name} ${provider.profession} ${provider.headline ?? ""} ${provider.categoryName ?? ""} ${provider.location}`.toLowerCase(); const stem = word.length > 5 ? word.slice(0, 5) : word; return haystack.includes(word) || haystack.includes(stem); })); const sorted = sort === "Recommended" ? rankPublicProviders(matches) : [...matches].sort((a, b) => sort === "Highest rated" ? b.rating - a.rating : (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY)); return <PublicLayout><main><section className="bg-sand py-10 md:py-14"><div className="page-shell"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Search results</p><h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-brand md:text-6xl">{query ? `Professionals for ${query}` : "Find a trusted professional"}</h1><p className="mt-3 text-sm text-muted-warm">{stateValue ? `Serving ${stateLabel(stateValue)}.` : "Serving all 36 states and the FCT."}</p><div className="mt-7"><SearchPanel compact idPrefix="results" initialService={service} initialLocation={location} /></div></div></section><section className="page-shell py-10 md:py-14"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-warm"><span className="font-semibold text-brand">{sorted.length} {sorted.length === 1 ? "professional" : "professionals"}</span> found</p><label className="flex items-center gap-2 text-sm text-muted-warm">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-lg border border-sand-deep bg-primary-foreground px-3 py-2 text-brand outline-none"><option>Recommended</option><option>Highest rated</option><option>Price: low to high</option></select></label></div>{providersQuery.isLoading ? <p className="mt-8 text-center text-sm text-muted-warm">Loading professionals…</p> : sorted.length > 0 ? <div className="mt-5 grid gap-3 lg:grid-cols-2">{sorted.map((provider) => <ProviderCard provider={provider} key={provider.id} />)}</div> : <div className="mt-8 rounded-3xl bg-primary-foreground p-8 text-center ring-1 ring-sand-deep/70"><Search className="mx-auto size-8 text-terracotta" /><h2 className="mt-4 font-display text-2xl font-semibold text-brand">No professionals match yet.</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-warm">We are still onboarding and verifying providers. Try a broader service name, or check back soon as new professionals join.</p><Button asChild variant="terracotta" className="mt-6 rounded-full"><Link to="/directory" search={{ service: "", location }}>Browse directory <ArrowRight /></Link></Button></div>}</section></main></PublicLayout>; }

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  const id = `filter-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold uppercase tracking-[0.14em] text-muted-warm">{label}</label>
      <div className="relative mt-2">
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-xl border border-sand-deep bg-primary-foreground px-3 py-2.5 pr-9 text-sm font-medium text-brand outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-warm" />
      </div>
    </div>
  );
}

export function DirectoryPage({ service = "", location = "" }: { service?: string | undefined; location?: string | undefined }) {
  const [sort, setSort] = useState("Recommended");
  const [showFilters, setShowFilters] = useState(false);
  const categoryFromService = categories.find((item) => item.name.toLowerCase() === service.trim().toLowerCase());
  const [category, setCategory] = useState(categoryFromService ? categoryFromService.name : "All categories");
  const [area, setArea] = useState(() => stateLabel(resolveState(location)) || ALL_NIGERIA);
  const [lga, setLga] = useState(ALL_LGAS);
  const areaState = area === ALL_NIGERIA ? "" : resolveState(area);
  const changeArea = (value: string) => { setArea(value); setLga(ALL_LGAS); };
  const [price, setPrice] = useState(priceRanges[0]!.label);
  const [rating, setRating] = useState(ratingFilters[0]!.label);
  const [experience, setExperience] = useState(experienceFilters[0]!.label);
  const [availability, setAvailability] = useState(availabilityFilterOptions[0]!);
  const providersQuery = usePublicProviders();
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = useMemo(() => {
    const range = priceRanges.find((item) => item.label === price) ?? priceRanges[0]!;
    const minRating = (ratingFilters.find((item) => item.label === rating) ?? ratingFilters[0]!).min;
    const minYears = (experienceFilters.find((item) => item.label === experience) ?? experienceFilters[0]!).min;
    const list = (providersQuery.data ?? []).filter((provider) => {
      if (category !== "All categories" && provider.categoryName !== category) return false;
      if (areaState && provider.state !== areaState) return false;
      if (areaState && lga !== ALL_LGAS && provider.city.toLowerCase() !== lga.toLowerCase() && !provider.location.toLowerCase().includes(lga.toLowerCase())) return false;
      if (provider.price != null && (provider.price < range.min || provider.price > range.max)) return false;
      if (provider.rating < minRating) return false;
      if (provider.experienceYears < minYears) return false;
      if (availability !== availabilityFilterOptions[0] && availabilityLabels[provider.availabilityStatus] !== availability) return false;
      if (verifiedOnly && !provider.verified) return false;
      return true;
    });
    if (sort === "Recommended") return rankPublicProviders(list);
    return list.sort((a, b) => sort === "Highest rated" ? b.rating - a.rating : sort === "Price: low to high" ? (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY) : sort === "Most experienced" ? b.experienceYears - a.experienceYears : 0);
  }, [providersQuery.data, category, areaState, lga, price, rating, experience, availability, verifiedOnly, sort]);

  const resetFilters = () => {
    setCategory("All categories");
    changeArea(ALL_NIGERIA);
    setPrice(priceRanges[0]!.label);
    setRating(ratingFilters[0]!.label);
    setExperience(experienceFilters[0]!.label);
    setAvailability(availabilityFilterOptions[0]!);
    setVerifiedOnly(false);
  };

  const filterPanel = (
    <div className="space-y-5">
      <FilterSelect label="Service category" value={category} onChange={setCategory} options={["All categories", ...categories.map((item) => item.name)]} />
      <FilterSelect label="State" value={area} onChange={changeArea} options={[ALL_NIGERIA, ...NIGERIA_STATES.map((item) => item.label)]} />
      {areaState && <FilterSelect label="Local government area" value={lga} onChange={setLga} options={[ALL_LGAS, ...lgasForState(areaState)]} />}
      <FilterSelect label="Price range" value={price} onChange={setPrice} options={priceRanges.map((item) => item.label)} />
      <FilterSelect label="Rating" value={rating} onChange={setRating} options={ratingFilters.map((item) => item.label)} />
      <FilterSelect label="Experience" value={experience} onChange={setExperience} options={experienceFilters.map((item) => item.label)} />
      <FilterSelect label="Availability" value={availability} onChange={setAvailability} options={availabilityFilterOptions} />
      <label className="flex items-center gap-3 rounded-2xl bg-sand p-4 text-sm font-semibold text-brand">
        <input type="checkbox" checked={verifiedOnly} onChange={(event) => setVerifiedOnly(event.target.checked)} className="size-4" />
        <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-accent-green" /> Verified providers only</span>
      </label>
      <Button variant="outline" className="w-full rounded-full" onClick={resetFilters}>Clear all filters</Button>
    </div>
  );

  return <PublicLayout><main><section className="bg-sand py-10 md:py-14"><div className="page-shell"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Nigeria directory</p><h1 className="mt-3 font-display text-4xl font-semibold text-brand md:text-6xl">Find your next trusted pro.</h1><div className="mt-7"><SearchPanel compact idPrefix="directory" initialService={service} initialLocation={location} /></div></div></section>
    <section className="page-shell grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block">
        <p className="font-display text-xl font-semibold text-brand">Refine results</p>
        <div className="mt-5">{filterPanel}</div>
      </aside>
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:flex-wrap sm:justify-between">
          <p className="min-w-0 text-sm text-muted-warm"><span className="font-semibold text-brand">{filtered.length} {filtered.length === 1 ? "professional" : "professionals"}</span> matching your filters</p>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" className="rounded-full lg:hidden" onClick={() => setShowFilters((open) => !open)}><SlidersHorizontal className="size-4" /> Filters</Button>
            <label className="flex items-center gap-2 text-sm text-muted-warm"><span className="hidden sm:inline">Sort by</span>
              <select aria-label="Sort providers" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-lg border border-sand-deep bg-primary-foreground px-3 py-2 text-brand outline-none"><option>Recommended</option><option>Highest rated</option><option>Price: low to high</option><option>Most experienced</option></select>
            </label>
          </div>
        </div>
        {showFilters && <div className="mt-5 rounded-3xl bg-primary-foreground p-5 ring-1 ring-sand-deep/70 lg:hidden">{filterPanel}</div>}
        {providersQuery.isLoading ? <p className="mt-8 text-center text-sm text-muted-warm">Loading professionals…</p> : filtered.length > 0 ? <div className="mt-5 grid gap-3 xl:grid-cols-2">{filtered.map((provider) => <ProviderCard provider={provider} key={provider.id} />)}</div> : (providersQuery.data ?? []).length === 0 ? <ProvidersEmptyState title="Our first professionals are on the way." body="We are verifying and onboarding trusted professionals across Nigeria right now. Check back soon — or join as a provider and be among the first listed." /> : <div className="mt-6 rounded-3xl bg-primary-foreground p-8 text-center ring-1 ring-sand-deep/70"><Search className="mx-auto size-8 text-terracotta" /><h2 className="mt-4 font-display text-2xl font-semibold text-brand">No professionals match these filters.</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-warm">Try widening your price range or clearing a filter to see more of the directory.</p><Button variant="terracotta" className="mt-6 rounded-full" onClick={resetFilters}>Clear all filters</Button></div>}
      </div>
    </section>
  </main></PublicLayout>;
}

export function ProviderProfilePage({ id }: { id: string }) {
  return <LiveProviderProfile id={id} />;
}


export function HowItWorksPage() { return <PublicLayout><main className="page-shell py-12 md:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Simple by design</p><h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-[1.02] text-brand md:text-7xl">A better way to get good work done.</h1><div className="mt-12 grid gap-5 md:grid-cols-2"><Workflow title="For clients" intro="Find the right help without the runaround." steps={["Search for a service", "Find a professional", "Contact or request a service", "Get your job done", "Leave a review"]} /><Workflow title="For service providers" intro="Turn your skills into a profile clients can trust." steps={["Create an account", "Build your professional profile", "Add your services", "Receive client requests", "Grow your business"]} /></div></main></PublicLayout>; }
function Workflow({ title, intro, steps }: { title: string; intro: string; steps: string[] }) { return <section className="rounded-3xl bg-primary-foreground p-6 ring-1 ring-sand-deep/70 md:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">{title}</p><h2 className="mt-3 font-display text-3xl font-semibold text-brand">{intro}</h2><ol className="mt-8 space-y-5">{steps.map((step, index) => <li key={step} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand font-display font-semibold text-terracotta-deep">{index + 1}</span><span className="pt-1 text-sm font-semibold text-ink">{step}</span></li>)}</ol></section>; }

export function AboutPage() { return <PublicLayout><main className="page-shell py-12 md:py-20"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">About SERVICONNECT</p><h1 className="mt-4 font-display text-5xl font-semibold leading-[1.03] text-brand md:text-7xl">Good work is everywhere. Finding it should be easy.</h1><p className="mt-6 text-lg leading-8 text-muted-warm">SERVICONNECT is building the trusted layer between people who need a job done and professionals who know how to do it well — serving all 36 states and the FCT.</p></div><div className="mt-14 grid gap-4 md:grid-cols-3"><div className="rounded-3xl bg-brand p-6 text-primary-foreground"><ShieldCheck className="size-7 text-amber" /><h2 className="mt-10 font-display text-2xl">Trust first</h2><p className="mt-3 text-sm leading-6 text-primary-foreground/70">Clear profiles, verification signals and real reviews help every decision feel easier.</p></div><div className="rounded-3xl bg-sand p-6"><MapPin className="size-7 text-terracotta" /><h2 className="mt-10 font-display text-2xl text-brand">Local by design</h2><p className="mt-3 text-sm leading-6 text-muted-warm">We build around the neighbourhoods and language of every Nigerian state.</p></div><div className="rounded-3xl bg-primary-foreground p-6 ring-1 ring-sand-deep"><Sparkles className="size-7 text-accent-green" /><h2 className="mt-10 font-display text-2xl text-brand">Useful, not noisy</h2><p className="mt-3 text-sm leading-6 text-muted-warm">A focused marketplace that helps people move from search to done.</p></div></div></main></PublicLayout>; }

export function ContactPage() { return <PublicLayout><main className="page-shell grid gap-10 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-20"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Contact us</p><h1 className="mt-4 font-display text-5xl font-semibold leading-[1.03] text-brand">Let’s make the next job easier.</h1><p className="mt-5 text-base leading-7 text-muted-warm">Questions about finding a professional, joining the directory or building a partnership? We’d love to hear from you.</p><div className="mt-8 space-y-4 text-sm text-muted-warm"><p className="flex items-center gap-3"><MessageCircle className="size-5 text-terracotta" />hello@serviconnect.ng</p><p className="flex items-center gap-3"><MapPin className="size-5 text-terracotta" />Abuja, Nigeria</p><p className="flex items-center gap-3"><Clock3 className="size-5 text-terracotta" />Monday–Friday · 9am–5pm</p></div></div><form className="rounded-3xl bg-primary-foreground p-6 shadow-soft ring-1 ring-sand-deep/70" onSubmit={(event) => event.preventDefault()}><label className="block text-sm font-semibold text-brand">Your name<input className="mt-2 h-12 w-full rounded-xl border border-sand-deep bg-cream px-4 text-sm outline-none focus:border-terracotta" placeholder="Ada Okoye" /></label><label className="mt-5 block text-sm font-semibold text-brand">Email address<input type="email" className="mt-2 h-12 w-full rounded-xl border border-sand-deep bg-cream px-4 text-sm outline-none focus:border-terracotta" placeholder="you@example.com" /></label><label className="mt-5 block text-sm font-semibold text-brand">How can we help?<textarea className="mt-2 min-h-32 w-full resize-y rounded-xl border border-sand-deep bg-cream px-4 py-3 text-sm outline-none focus:border-terracotta" placeholder="Tell us a little about your question…" /></label><Button type="submit" variant="terracotta" size="xl" className="mt-5 w-full rounded-2xl">Send message <ArrowRight /></Button></form></main></PublicLayout>; }

export function FaqPage() { const faqs = [["How does SERVICONNECT work?", "Search by service and location, compare professionals, then choose the person who feels right for the job."], ["Are providers verified?", "Profiles can show verification status, ratings, experience and availability. Verification is being rolled out in phases."], ["Where is SERVICONNECT available?", "SERVICONNECT is available in all 36 states and the Federal Capital Territory. Choose your state when you search or set up your profile."], ["Can I join as a provider?", "Yes. Create an account, choose Service Provider and set up your professional profile."], ["Are bookings and payments live?", "Not yet. Phase 1 focuses on the trusted directory foundation; bookings, messaging and payments follow in later phases."]]; return <PublicLayout><main className="page-shell max-w-4xl py-12 md:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">Questions, answered</p><h1 className="mt-4 font-display text-5xl font-semibold text-brand md:text-7xl">Everything you need to know.</h1><div className="mt-10 divide-y divide-sand-deep rounded-3xl bg-primary-foreground px-6 ring-1 ring-sand-deep/70">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-xl font-semibold text-brand"><span>{question}</span><ChevronDown className="size-5 shrink-0 text-terracotta transition-transform group-open:rotate-180" /></summary><p className="max-w-2xl pt-3 text-sm leading-7 text-muted-warm">{answer}</p></details>)}</div></main></PublicLayout>; }

export function BlogPage() { return <PublicLayout><main className="page-shell py-12 md:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">The SERVICONNECT journal</p><h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.03] text-brand md:text-7xl">Useful ideas for getting things done.</h1><div className="mt-12 grid gap-4 md:grid-cols-3">{blogPosts.map((post, index) => <Link to="/blog/$slug" params={{ slug: post.slug }} key={post.title} className="group rounded-3xl bg-primary-foreground p-6 ring-1 ring-sand-deep transition-all hover:-translate-y-1 hover:shadow-lift"><span className="text-xs font-bold uppercase tracking-[0.15em] text-amber">{post.category}</span><h2 className="mt-14 font-display text-2xl font-semibold leading-tight text-brand">{post.title}</h2><p className="mt-5 text-xs text-muted-warm">{post.date} <ArrowRight className="ml-1 inline size-3 transition-transform group-hover:translate-x-1" /></p></Link>)}</div></main></PublicLayout>; }

export function BlogArticlePage({ slug }: { slug: string }) { const post = getBlogPostBySlug(slug); const title = post?.title ?? "SERVICONNECT journal article"; return <PublicLayout><main className="page-shell max-w-3xl py-12 md:py-20"><Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta-deep"><ArrowRight className="size-4 rotate-180" />Back to journal</Link><p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-amber">SERVICONNECT journal · May 12, 2026</p><h1 className="mt-4 font-display text-5xl font-semibold leading-[1.03] text-brand md:text-7xl">{title}</h1><div className="prose prose-lg mt-10 max-w-none text-muted-warm"><p>Finding the right person for a job starts with better information. A useful profile should make it easy to understand what someone does, where they work, how much experience they bring and what other clients thought of the experience.</p><p>That is why SERVICONNECT puts service, location, availability, ratings and verification signals in one calm, comparable place. The aim is not to add noise — it is to make a good decision feel more natural.</p><h2 className="font-display text-3xl font-semibold text-brand">Start with the details that matter</h2><p>Look for a clear description of the service, a realistic starting price and a location that works for you. Then use ratings and reviews as context, not as the only answer.</p></div><div className="mt-12 rounded-3xl bg-sand p-6"><p className="font-display text-2xl font-semibold text-brand">Ready to find your pro?</p><Button asChild variant="terracotta" className="mt-4 rounded-full"><Link to="/directory" search={{ service: "", location: "" }}>Browse the directory <ArrowRight /></Link></Button></div></main></PublicLayout>; }

export function DashboardShell({ role }: { role: "client" | "provider" | "admin" }) { const { user, signOut } = useAuth(); const title = role === "client" ? "Your client workspace" : role === "provider" ? "Your provider workspace" : "Admin workspace"; const nav = role === "client" ? ["Overview", "Find services", "Service requests", "Bookings", "Saved providers", "Messages", "Reviews", "Profile settings"] : role === "provider" ? ["Overview", "Professional profile", "Services", "Pricing", "Portfolio", "Availability", "Service requests", "Bookings", "Earnings", "Reviews", "Verification", "Profile settings"] : ["Overview", "User management", "Provider verification", "Service categories", "Service requests", "Bookings", "Reviews", "Blog management", "FAQ management", "Analytics", "Site settings"]; return <div className="min-h-screen bg-cream text-ink"><header className="border-b border-sand-deep bg-primary-foreground"><div className="page-shell flex min-h-[88px] items-center justify-between gap-3 py-2"><Logo /><div className="flex items-center gap-2"><Button variant="ghost" size="icon" className="text-brand" aria-label="Notifications"><Bell /></Button><Button variant="outline" className="rounded-full" onClick={() => void signOut()}><span className="hidden sm:inline">Sign out</span><ArrowRight className="rotate-180" /></Button></div></div></header><main className="page-shell grid gap-8 py-8 lg:grid-cols-[240px_1fr]"><aside className="hidden rounded-3xl bg-primary-foreground p-5 ring-1 ring-sand-deep lg:block"><p className="text-xs font-bold uppercase tracking-[0.16em] text-amber">{role === "admin" ? "Control room" : role === "provider" ? "Provider portal" : "Client portal"}</p><p className="mt-3 truncate font-display text-xl font-semibold text-brand">{user?.email ?? "Welcome back"}</p><nav className="mt-8 flex flex-col gap-1">{nav.map((item, index) => <button type="button" key={item} className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold ${index === 0 ? "bg-sand text-brand" : "text-muted-warm hover:bg-cream hover:text-brand"}`}>{item}{index === 0 && <ChevronRight className="size-4" />}</button>)}</nav></aside><section><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-deep">{role === "admin" ? "Overview" : "Good to see you"}</p><h1 className="mt-2 font-display text-4xl font-semibold text-brand">{title}</h1></div><span className="rounded-full bg-accent-green/10 px-3 py-1.5 text-xs font-semibold text-accent-green ring-1 ring-accent-green/20">Phase 1 foundation</span></div><div className="mt-8 grid gap-4 md:grid-cols-3"><Stat label={role === "provider" ? "Profile views" : role === "admin" ? "Active providers" : "Saved providers"} value={role === "provider" ? "248" : role === "admin" ? "1,284" : "12"} icon={<UserRound />} /><Stat label={role === "provider" ? "Service requests" : role === "admin" ? "Pending reviews" : "Open requests"} value={role === "provider" ? "18" : role === "admin" ? "36" : "3"} icon={<MessageCircle />} /><Stat label={role === "provider" ? "Average rating" : role === "admin" ? "Verified this week" : "Reviews given"} value={role === "provider" ? "4.9" : role === "admin" ? "24" : "8"} icon={<Star />} /></div><div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]"><div className="rounded-3xl bg-primary-foreground p-6 ring-1 ring-sand-deep"><div className="flex items-center justify-between"><h2 className="font-display text-2xl font-semibold text-brand">Next steps</h2><CircleHelp className="size-5 text-muted-warm" /></div><div className="mt-5 space-y-3"><Checklist text={role === "provider" ? "Complete your professional profile" : role === "admin" ? "Review pending provider verifications" : "Tell us what service you need"} /><Checklist text={role === "provider" ? "Add your first service" : role === "admin" ? "Review the service catalogue" : "Explore featured providers"} /><Checklist text={role === "provider" ? "Set your availability" : role === "admin" ? "Check platform activity" : "Save providers for later"} /></div></div><div className="rounded-3xl bg-brand p-6 text-primary-foreground"><Sparkles className="size-6 text-amber" /><h2 className="mt-8 font-display text-2xl font-semibold">Built for what comes next.</h2><p className="mt-3 text-sm leading-6 text-primary-foreground/70">Bookings, messaging, payments and deeper workflows will arrive in the next phases.</p><Button asChild variant="terracotta" className="mt-5 rounded-full"><Link to="/directory" search={{ service: "", location: "" }}>Keep exploring <ArrowRight /></Link></Button></div></div></section></main></div>; }
function Stat({ label, value, icon }: { label: string; value: string; icon: ReactNode }) { return <div className="rounded-3xl bg-primary-foreground p-5 ring-1 ring-sand-deep"><span className="grid size-10 place-items-center rounded-xl bg-sand text-terracotta">{icon}</span><p className="mt-5 font-display text-3xl font-semibold text-brand">{value}</p><p className="mt-1 text-sm text-muted-warm">{label}</p></div>; }
function Checklist({ text }: { text: string }) { return <div className="flex items-center gap-3 rounded-2xl bg-cream p-3 text-sm font-semibold text-ink"><span className="grid size-7 place-items-center rounded-full bg-accent-green/15 text-accent-green"><Check className="size-4" /></span>{text}<ChevronRight className="ml-auto size-4 text-muted-warm" /></div>; }