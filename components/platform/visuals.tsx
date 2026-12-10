import type React from "react";
import Link from "next/link";
import {
  ArrowDown,
  BarChart3,
  Bell,
  BookOpen,
  Boxes,
  Check,
  FileSpreadsheet,
  History,
  KeyRound,
  LayoutDashboard,
  LineChart,
  Mail,
  Megaphone,
  MessageSquare,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { aiTools } from "@/lib/site-content";

// Illustrations built in code. All names and figures are fictitious.

const SOURCES: { icon: LucideIcon; name: string; short?: string; system: string; logo: string; more: string }[] = [
  { icon: Boxes, name: "ERP", system: "AFAS", logo: "/logos/sources/afas.png", more: "SAP, IT's Perfect" },
  { icon: BookOpen, name: "Boekhouding", system: "Exact Online", logo: "/logos/sources/exact.svg", more: "Twinfield, Snelstart" },
  { icon: ShoppingCart, name: "Webshop", system: "Shopify", logo: "/logos/sources/shopify.svg", more: "WooCommerce, Magento" },
  { icon: Users, name: "CRM", system: "Salesforce", logo: "/logos/sources/salesforce.svg", more: "HubSpot, Dynamics" },
  { icon: Megaphone, name: "Marketing", system: "Google Ads", logo: "/logos/sources/google-ads.svg", more: "Meta, Triple Whale" },
  { icon: FileSpreadsheet, name: "Excel en bestanden", short: "Excel", system: "SharePoint", logo: "/logos/sources/sharepoint.svg", more: "OneDrive, Dropbox" },
];

export function AiLogo({ name, logo, size = "md" }: { name: string; logo: string; size?: "sm" | "md" }) {
  const box = size === "sm" ? "w-6 h-6 p-1" : "w-9 h-9 p-1.5";
  return (
    <span className={`${box} shrink-0 rounded-lg bg-white flex items-center justify-center shadow-sm`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG */}
      <img src={logo} alt="" className="w-full h-full" />
      <span className="sr-only">{name}</span>
    </span>
  );
}

/** Row of AI tool logos on a light surface. */
export function AiLogoRow() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {aiTools.map((t) => (
        <li key={t.name} className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-4">
          <AiLogo {...t} />
          <span className="font-display font-semibold text-ink text-sm">{t.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Weekly report mail with a Teams-style alert on top. */
export function ReportMockup() {
  const bars = [52, 61, 48, 70, 66, 78, 84];
  return (
    <div className="relative pb-16 sm:pb-12">
      <div className="rounded-2xl bg-surface text-ink shadow-2xl shadow-black/40 overflow-hidden">
        <div className="border-b border-rule px-5 py-3 text-xs text-ink-muted space-y-1">
          <p><span className="text-ink-soft">Van</span> Rapportages · Jouw dataplatform</p>
          <p><span className="text-ink-soft">Aan</span> directie@jouwbedrijf.nl</p>
          <p className="text-sm font-semibold text-ink pt-1">Weekrapport: omzet per kanaal</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-ink-muted mb-3">Maandag 8:00 · week 48</p>
          <div className="grid grid-cols-3 gap-2 mb-5">
            {[
              { label: "Omzet", value: "€ 92.300", delta: "+4%" },
              { label: "Marge", value: "41,2%", delta: "+0,8 pt" },
              { label: "Orders", value: "612", delta: "+7%" },
            ].map((k) => (
              <div key={k.label} className="rounded-lg bg-canvas px-3 py-2.5">
                <p className="text-[11px] text-ink-muted">{k.label}</p>
                <p className="font-display font-bold text-base sm:text-lg leading-tight">{k.value}</p>
                <p className="text-[11px] text-brand font-medium">{k.delta}</p>
              </div>
            ))}
          </div>
          <div className="flex items-end gap-2 h-24 mb-16 sm:mb-12" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t ${i === bars.length - 1 ? "bg-brand" : "bg-brand/25"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-2 left-4 right-4 sm:right-auto sm:-left-6 sm:w-80 rounded-xl border border-white/10 bg-night-elevated p-4 shadow-2xl shadow-black/50">
        <div className="flex items-start gap-3">
          <span className="w-8 h-8 shrink-0 rounded-lg bg-brand/20 flex items-center justify-center">
            <Bell className="w-4 h-4 text-brand-bright" aria-hidden="true" />
          </span>
          <div className="text-sm">
            <p className="text-night-ink font-medium">Teams · kanaal Inkoop · 9:00</p>
            <p className="text-night-soft-ink leading-snug mt-0.5">3 orders wachten langer dan 5 dagen op voorraad.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Browser window with a small app built on the platform API. */
export function AppMockup() {
  const rows = [
    { team: "Webshop", value: "€ 162.000", pct: 92 },
    { team: "Zakelijk", value: "€ 118.500", pct: 104 },
    { team: "Marketplaces", value: "€ 41.300", pct: 77 },
  ];
  return (
    <div className="relative pb-14">
      <div className="rounded-2xl bg-surface text-ink shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center gap-3 border-b border-rule bg-canvas px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
          </span>
          <span className="flex-1 rounded-md bg-surface border border-rule px-3 py-1 text-[11px] text-ink-muted font-mono truncate">
            doelen.jouwbedrijf.nl
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-5">
            <p className="font-display font-bold">Omzet tegenover doel</p>
            <span className="text-xs text-ink-muted">December</span>
          </div>
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.team}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{r.team}</span>
                  <span className="font-mono text-ink-soft">{r.value}</span>
                </div>
                <div className="h-2.5 rounded-full bg-canvas overflow-hidden">
                  <div
                    className={`h-full rounded-full ${r.pct >= 100 ? "bg-brand" : "bg-brand/50"}`}
                    style={{ width: `${Math.min(r.pct, 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-ink-muted mt-1">{r.pct}% van doel</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="absolute bottom-0 right-4 sm:-right-4 rounded-xl border border-white/10 bg-night-elevated px-4 py-3 font-mono text-[12px] shadow-2xl shadow-black/50">
        <p className="text-brand-bright">GET /api/omzet?per=team</p>
        <p className="text-night-muted-ink">200 OK · sleutel: alleen omzet</p>
      </div>
    </div>
  );
}

/** Weekly sales: actuals, forecast and band. Fictitious data. */
export function ForecastChart() {
  const actual = [42, 48, 45, 53, 58, 55, 63, 66, 71, 74];
  const forecast = [74, 79, 85, 88, 93, 97];
  const W = 640;
  const H = 260;
  const pad = { l: 36, r: 16, t: 16, b: 32 };
  const weeks = actual.length + forecast.length - 1;
  const x = (i: number) => pad.l + (i / (weeks - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - 30) / 80) * (H - pad.t - pad.b);
  const line = (vals: number[], offset: number) =>
    vals.map((v, i) => `${i ? "L" : "M"}${x(i + offset).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const off = actual.length - 1;
  const band =
    forecast.map((v, i) => `${i ? "L" : "M"}${x(i + off)},${y(v + i * 1.6)}`).join(" ") +
    " " +
    [...forecast].reverse().map((v, i) => { const j = forecast.length - 1 - i; return `L${x(j + off)},${y(v - j * 1.6)}`; }).join(" ") +
    " Z";
  const stockOut = off + 3;

  return (
    <figure className="rounded-2xl border border-white/10 bg-night-soft/80 p-5 md:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <span className="font-display font-semibold text-night-ink">Hoodie zwart, verkoop per week</span>
        <span className="flex gap-4 text-xs text-night-soft-ink">
          <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-night-ink" />Verkocht</span>
          <span className="flex items-center gap-1.5"><span className="w-4 border-t-2 border-dashed border-brand-bright" />Prognose</span>
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Voorbeeld: verkoop stijgt van 42 naar 74 per week, prognose loopt op naar 97 per week.">
        {[40, 60, 80, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="currentColor" className="text-white/8" />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="fill-night-muted-ink text-[11px]">{v}</text>
          </g>
        ))}
        <path d={band} className="fill-brand-bright/15" />
        <path d={line(actual, 0)} fill="none" strokeWidth="2.5" className="stroke-night-ink" />
        <path d={line(forecast, off)} fill="none" strokeWidth="2.5" strokeDasharray="6 6" className="stroke-brand-bright" />
        <line x1={x(stockOut)} x2={x(stockOut)} y1={pad.t} y2={H - pad.b} strokeDasharray="3 4" className="stroke-white/30" />
        <text x={x(stockOut) + 6} y={pad.t + 12} className="fill-night-soft-ink text-[11px]">Voorraad op</text>
        {Array.from({ length: weeks }, (_, i) => i).filter((i) => i % 3 === 0).map((i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" className="fill-night-muted-ink text-[11px]">wk {38 + i}</text>
        ))}
      </svg>
      <p className="mt-3 text-sm text-night-soft-ink">
        Bestelvoorstel: <span className="text-night-ink font-medium">120 stuks voor vrijdag</span>, anders is de voorraad op in week 50.
      </p>
    </figure>
  );
}

/** Sources flowing into three warehouse layers and out to tools. Dark surfaces. */
/** Key safety facts of the hosted platform, on the dark hero. */
export function TrustVisual() {
  const facts = [
    { icon: ShieldCheck, label: "Data in de EU", sub: "Microsoft Azure, Zweden of West-Europa" },
    { icon: Boxes, label: "Eigen omgeving per klant", sub: "geen gedeelde database of server" },
    { icon: KeyRound, label: "Alleen lezen", sub: "een AI-tool kan niets wijzigen" },
    { icon: History, label: "Back-up die niemand kan wissen", sub: "90 dagen beschermd" },
    { icon: Trash2, label: "Alles weg binnen 90 dagen", sub: "na het einde van de dienst" },
  ];
  return (
    <ul className="rounded-2xl border border-white/10 bg-night-soft/80 p-5 md:p-6 space-y-2.5">
      {facts.map(({ icon: Icon, label, sub }) => (
        <li key={label} className="flex items-center gap-4 rounded-xl border border-white/10 bg-night-elevated px-4 py-3.5">
          <span className="w-10 h-10 shrink-0 rounded-lg bg-brand-bright/15 flex items-center justify-center">
            <Icon className="w-5 h-5 text-brand-bright" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-display font-semibold text-night-ink text-sm sm:text-base">{label}</span>
            <span className="block text-xs text-night-soft-ink">{sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function WarehouseVisual() {
  const layers = [
    { label: "Ruwe data", sub: "kopie van elke bron, met historie", alpha: 0.1 },
    { label: "Opgeschoond en gekoppeld", sub: "klanten, orders, artikelen", alpha: 0.2 },
    { label: "Vaste definities", sub: "omzet, marge, voorraad", alpha: 0.32 },
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-night-soft/80 p-5 md:p-6">
      <div className="flex flex-wrap gap-2 mb-5" aria-label="Bronnen">
        {SOURCES.slice(0, 5).map(({ icon: Icon, name }) => (
          <span key={name} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-night-elevated px-3 py-1 text-xs text-night-soft-ink">
            <Icon className="w-3.5 h-3.5 text-brand-bright" aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
      <ArrowDown className="w-5 h-5 text-brand-bright mx-auto mb-3" aria-hidden="true" />
      <div className="space-y-2.5 [perspective:900px]">
        {layers.map((l) => (
          <div
            key={l.label}
            className="rounded-xl border border-brand-bright/40 px-5 py-4 flex items-center justify-between gap-4"
            style={{ background: `rgba(76,130,255,${l.alpha})`, transform: "rotateX(18deg)" }}
          >
            <span className="font-display font-semibold text-night-ink text-sm sm:text-base">{l.label}</span>
            <span className="text-xs text-night-soft-ink text-right">{l.sub}</span>
          </div>
        ))}
      </div>
      <ArrowDown className="w-5 h-5 text-brand-bright mx-auto my-3" aria-hidden="true" />
      <div className="grid grid-cols-3 gap-2 text-center text-xs text-night-soft-ink">
        {[
          { icon: BarChart3, label: "Power BI" },
          { icon: LineChart, label: "AI-tools" },
          { icon: Mail, label: "Rapportages" },
        ].map(({ icon: Icon, label }) => (
          <span key={label} className="rounded-lg border border-white/10 bg-night-elevated px-2 py-2.5 flex flex-col items-center gap-1.5">
            <Icon className="w-4 h-4 text-brand-bright" aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Settings dialog for adding the MCP connector. Light surface. */
export function ConnectMock() {
  return (
    <div className="rounded-2xl border border-rule bg-surface shadow-xl shadow-ink/5 overflow-hidden">
      <div className="border-b border-rule bg-canvas px-5 py-3 text-xs text-ink-muted">Instellingen › Connectors › Toevoegen</div>
      <div className="p-5 space-y-4">
        <label className="block">
          <span className="text-xs text-ink-muted">Naam</span>
          <span className="mt-1 block rounded-lg border border-rule px-3 py-2 text-sm text-ink">Bedrijfsdata</span>
        </label>
        <label className="block">
          <span className="text-xs text-ink-muted">Adres van de server</span>
          <span className="mt-1 block rounded-lg border border-brand/50 px-3 py-2 text-sm font-mono text-ink truncate">https://mcp.jouwbedrijf.nl</span>
        </label>
        <div className="flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
            <Check className="w-4 h-4 text-brand" aria-hidden="true" /> Verbonden als jan@jouwbedrijf.nl
          </span>
          <span className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-brand-ink">Klaar</span>
        </div>
      </div>
    </div>
  );
}

// Hub diagram geometry: row pitch = card height + gap. Full: h-14 cards (68px), compact: h-11 (56px), mini (mobile): own sizes.
function hubGeometry(row: number, gap = 12, aiRow = row) {
  const h = SOURCES.length * row - gap;
  const aiTop = (h - (aiTools.length * aiRow - gap)) / 2;
  return {
    h,
    y: h / 2,
    aiTop,
    srcY: SOURCES.map((_, i) => (row - gap) / 2 + i * row),
    aiY: aiTools.map((_, i) => aiTop + (aiRow - gap) / 2 + i * aiRow),
  };
}

/** Curved connectors between a card column and the hub. Stretches horizontally; strokes stay crisp. */
function Connectors({ ys, side, spread, h }: { ys: number[]; side: "left" | "right"; spread: number; h: number }) {
  const HUB_Y = h / 2;
  const hubEnd = (y: number) => HUB_Y + (y - HUB_Y) * spread;
  const paths = ys.map((y) =>
    side === "left"
      ? { d: `M0 ${y} C55 ${y}, 45 ${hubEnd(y)}, 100 ${hubEnd(y)}`, a: [0, y], b: [100, hubEnd(y)] }
      : { d: `M0 ${hubEnd(y)} C55 ${hubEnd(y)}, 45 ${y}, 100 ${y}`, a: [0, hubEnd(y)], b: [100, y] },
  );
  return (
    <svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" className="w-full" style={{ height: h }} aria-hidden="true">
      {paths.map(({ d, a, b }) => (
        <g key={d}>
          <path d={d} fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 22" strokeLinecap="round" className="flow-dash" vectorEffect="non-scaling-stroke" />
          {[a, b].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y} l0 0`} stroke="currentColor" strokeWidth={7} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      ))}
    </svg>
  );
}

function LogoTile({ src, small = false, size }: { src: string; small?: boolean; size?: string }) {
  return (
    <span className={`${size ?? (small ? "w-7 h-7 p-1" : "w-9 h-9 p-1.5")} shrink-0 rounded-lg bg-white border border-rule flex items-center justify-center`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
      <img src={src} alt="" className="w-full h-full object-contain" />
    </span>
  );
}

/** Platform mark: DC Data logo inside two hexagon shells (the platform layers). */
function PlatformMark({ className }: { className: string }) {
  return (
    <div className={`${className} shrink-0 rounded-2xl bg-night-elevated ring-1 ring-white/10 shadow-lg shadow-brand/40`}>
      <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
        <g fill="none" strokeLinejoin="round">
          <polygon points="100,26 164.1,63 164.1,137 100,174 35.9,137 35.9,63" stroke="#fff" strokeWidth="9" />
          <polygon points="100,44 148.5,72 148.5,128 100,156 51.5,128 51.5,72" stroke="var(--color-brand-bright)" strokeWidth="7" />
        </g>
        <polygon points="100,58 136.4,79 136.4,121 100,142 63.6,121 63.6,79" fill="var(--color-brand-faint)" />
        <image href="/logos/dc-mark.png" x="64" y="64" width="72" height="72" />
      </svg>
    </div>
  );
}

function HubCore({ title, subtitle, y }: { title: string; subtitle: string; y: number }) {
  return (
    <>
      <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2" style={{ top: y }}>
        <div className="w-32 h-32 rounded-full bg-brand/10 ring-1 ring-brand-bright/25 flex items-center justify-center shadow-[0_0_80px_-10px] shadow-brand/60">
          <div className="w-24 h-24 rounded-full bg-brand/20 ring-1 ring-brand-bright/40 flex items-center justify-center">
            <PlatformMark className="w-16 h-16" />
          </div>
        </div>
      </div>
      <div className="mt-4 text-center lg:absolute lg:inset-x-0 lg:mt-0" style={{ top: y + 80 }}>
        <p className="font-display font-bold text-base text-night-ink tracking-tight whitespace-nowrap">{title}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-bright mt-1 whitespace-nowrap">{subtitle}</p>
      </div>
    </>
  );
}

/** Platform card with its layers, guarantees and the apps on top; replaces the round hub on /platform. */
function HubCard({ title }: { title: string }) {
  const layers = [
    ["Vaste definities", "omzet, marge"],
    ["Opgeschoond en gekoppeld", "klanten, orders"],
    ["Ruwe data uit je bronnen", "met historie"],
  ];
  const checks = ["Rechten per rol", "Elke nacht ververst", "Jouw cloud of de onze", "Historie bewaard", "Cijfers getest", "Inloggen met Microsoft"];
  const apps = [
    { icon: MessageSquare, label: "Chat", href: "/platform/chat-met-je-data" },
    { icon: LineChart, label: "Prognoses", href: "/platform/prognoses" },
    { icon: Mail, label: "Rapportages", href: "/platform/rapportages" },
    { icon: LayoutDashboard, label: "Eigen apps", href: "/platform/bouwen-op-je-data" },
  ];
  return (
    <div className="w-full lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 rounded-2xl border border-brand-bright/50 bg-night-elevated p-5 shadow-[0_0_80px_-10px] shadow-brand/60">
      <div className="flex items-center gap-3 mb-4">
        <PlatformMark className="w-12 h-12" />
        <span>
          <span className="block font-display font-bold text-lg text-night-ink tracking-tight leading-tight">{title}</span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-brand-bright mt-0.5">Gebouwd door DC Data</span>
        </span>
      </div>
      <div className="space-y-1.5 mb-4" aria-hidden="true">
        {layers.map(([layer, example], i) => (
          <div
            key={layer}
            className="flex items-center justify-between gap-3 rounded-lg border border-brand-bright/30 px-3 py-2 text-xs font-mono text-night-soft-ink"
            style={{ background: `rgba(76,130,255,${0.22 - i * 0.07})` }}
          >
            <span>{layer}</span>
            <span className="hidden sm:inline text-[10px] text-night-soft-ink/70 truncate">{example}</span>
          </div>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-night-soft-ink mb-4">
        {checks.map((i) => (
          <li key={i} className="flex items-start gap-1.5">
            <Check className="w-3.5 h-3.5 text-brand-bright shrink-0 mt-px" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-night-soft-ink mb-2">Erop gebouwd</p>
      <ul className="grid grid-cols-4 gap-1.5">
        {apps.map(({ icon: Icon, label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-1 py-2 text-[11px] text-night-soft-ink hover:border-brand-bright/60 hover:text-night-ink transition-colors"
            >
              <Icon className="w-4 h-4 text-brand-bright" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Phone-sized hub diagram: same left-to-right picture, scaled down (homepage hero below lg). */
function MiniHub({ title }: { title: string }) {
  const g = hubGeometry(30, 6); // h-6 chips + gap-1.5, same on both sides
  const label = "font-mono text-[9px] uppercase tracking-[0.14em] text-night-soft-ink mb-2";
  const chips = (items: readonly { name: string; logo: string }[], pad = 0) => (
    <ul className="grid grid-cols-[minmax(0,1fr)] content-start gap-1.5 w-24 shrink-0" style={{ paddingTop: pad }}>
      {items.map(({ name, logo }) => (
        <li key={name} className="h-6 flex items-center gap-1 rounded-md bg-white px-1.5 shadow-md shadow-black/20">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
          <img src={logo} alt="" className="w-3.5 h-3.5 shrink-0 object-contain" />
          <span className="font-display font-semibold text-[9.5px] leading-[1.1] tracking-tight text-ink">{name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    // Mirrored halves: platform dead centre, same chips and connector length left and right.
    <div className="lg:hidden max-w-md mx-auto grid grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] items-start text-brand-bright">
      <p className={label}>Jouw systemen</p>
      <span />
      <p className={`${label} text-right whitespace-nowrap`}>Je AI-tool</p>
      <div className="flex min-w-0">
        {chips(SOURCES)}
        <div className="flex-1 min-w-3"><Connectors ys={g.srcY} h={g.h} side="left" spread={0.18} /></div>
      </div>
      <div className="relative" style={{ height: g.h }}>
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: g.y }}>
          <div className="w-16 h-16 rounded-full bg-brand/20 ring-1 ring-brand-bright/40 flex items-center justify-center shadow-[0_0_50px_-8px] shadow-brand/60">
            <PlatformMark className="w-11 h-11" />
          </div>
        </div>
        <p className="absolute -inset-x-2 text-center font-display font-bold text-[10px] leading-tight text-night-ink" style={{ top: g.y + 38 }}>
          {title}
        </p>
      </div>
      <div className="flex min-w-0">
        <div className="flex-1 min-w-3"><Connectors ys={g.aiY} h={g.h} side="right" spread={0.18} /></div>
        {chips(aiTools, g.aiTop)}
      </div>
    </div>
  );
}

/** Sources → hub → AI tools, with curved connectors. For dark sections. `detailed` shows the platform layers (for /platform); otherwise a compact version (homepage hero). */
export function HubDiagram({
  platform,
  detailed = false,
}: {
  platform: { title: string; subtitle: string; items: readonly string[] };
  detailed?: boolean;
}) {
  const cols = detailed
    ? "lg:grid-cols-[minmax(0,16rem)_minmax(2.5rem,1fr)_24rem_minmax(2.5rem,1fr)_minmax(0,11rem)]"
    : "lg:grid-cols-[minmax(0,15rem)_minmax(2.5rem,1fr)_9rem_minmax(2.5rem,1fr)_minmax(0,13rem)]";
  const label = "font-mono text-[11px] uppercase tracking-[0.18em] text-night-soft-ink";
  const g = detailed ? hubGeometry(72, 24) : hubGeometry(56); // detailed: h-12 cards + gap-6, tall enough for the hub card
  const card = `${detailed ? "h-12" : "h-11"} flex items-center gap-2 lg:gap-3 rounded-xl bg-white px-2.5 shadow-lg shadow-black/20`;
  return (
    <div>
      {detailed ? null : <MiniHub title={platform.title} />}
      <div className={detailed ? "" : "hidden lg:block"}>
      <div className={`hidden lg:grid ${cols} mb-4`}>
        <p className={label}>Jouw systemen</p>
        <span />
        <span />
        <span />
        <p className={label}>Je AI-tool</p>
      </div>
      <div className={`grid grid-cols-1 ${cols} items-start text-brand-bright`}>
        <p className={`${label} mb-3 lg:hidden`}>Jouw systemen</p>
        <ul className={`grid grid-cols-2 lg:grid-cols-1 ${detailed ? "gap-2 lg:gap-6" : "gap-3"}`}>
          {SOURCES.map(({ name, short, system, logo, more }) => (
            <li key={name} className={card}>
              <LogoTile src={logo} small={!detailed} size={detailed ? "w-7 h-7 p-1 lg:w-9 lg:h-9 lg:p-1.5" : undefined} />
              <span className="min-w-0">
                <span className="block font-display font-semibold text-[13px] lg:text-sm text-ink leading-tight truncate">
                  <span className="lg:hidden">{short ?? name}</span>
                  <span className="hidden lg:inline">{name}</span>
                </span>
                {detailed ? (
                  <span className="block text-[11px] text-ink-muted truncate">
                    <span className="text-ink-soft font-medium">{system}</span>
                    <span className="hidden lg:inline">, {more}</span>
                  </span>
                ) : null}
              </span>
            </li>
          ))}
          {detailed ? (
            <li className="col-span-2 lg:col-span-1 flex items-center gap-2 px-1 pt-1 text-xs text-night-soft-ink">
              <Plus className="w-3.5 h-3.5 text-brand-bright shrink-0" aria-hidden="true" />
              En elk ander systeem met een API, database of export.
            </li>
          ) : null}
        </ul>
        <div className="hidden lg:block"><Connectors ys={g.srcY} h={g.h} side="left" spread={detailed ? 0.35 : 0.18} /></div>
        <div className="relative flex flex-col items-center lg:block">
          <span className="lg:hidden w-px h-10 my-2 bg-gradient-to-b from-transparent to-brand-bright/70" aria-hidden="true" />
          {detailed ? <HubCard title={platform.title} /> : <HubCore title={platform.title} subtitle={platform.subtitle} y={g.y} />}
          <span className="lg:hidden w-px h-10 my-2 bg-gradient-to-b from-brand-bright/70 to-transparent" aria-hidden="true" />
          <div className="hidden lg:block" style={{ height: g.h }} />
        </div>
        <div className="hidden lg:block"><Connectors ys={g.aiY} h={g.h} side="right" spread={detailed ? 0.35 : 0.18} /></div>
        <p className={`${label} mb-3 lg:hidden`}>Je AI-tool</p>
        <ul className={`grid grid-cols-2 lg:grid-cols-1 lg:pt-[var(--ai-top)] ${detailed ? "gap-3 lg:gap-6" : "gap-3"}`} style={{ "--ai-top": `${g.aiTop}px` } as React.CSSProperties}>
          {aiTools.map((t) => (
            <li key={t.name} className={card}>
              <AiLogo name={t.name} logo={t.logo} size="sm" />
              <span className="font-display font-semibold text-sm text-ink leading-tight">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </div>
  );
}
