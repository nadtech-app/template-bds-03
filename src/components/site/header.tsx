import Link from "next/link";
import navigation from "@/data/navigation.json";

export function Header({ locale }: { locale: "en" | "vi" }) {
  const menu = navigation[locale];
  const home = locale === "vi" ? "/vi/trang-chu/" : "/";
  const other = locale === "vi" ? "/" : "/vi/trang-chu/";
  return <header className="site-header">
    <Link href={home} aria-label="UOA Parc Tower home"><img src="/images/logo-2-6-4.webp" alt="UOA Parc Tower" className="h-12 w-auto" /></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{menu.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}</nav>
    <div className="language"><Link href={other}>{locale === "vi" ? "EN" : "VN"}</Link><span>{locale.toUpperCase()}</span></div>
    <details className="mobile-menu"><summary aria-label="Open menu"><span></span><span></span><span></span></summary><nav>{menu.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}</nav></details>
  </header>;
}
