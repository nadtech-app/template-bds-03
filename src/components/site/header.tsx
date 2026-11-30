import Link from "next/link";
import navigation from "@/data/navigation.json";

export function Header() {
  const menu = navigation.vi;
  return <header className="site-header">
    <Link href="/" aria-label="Trang chủ UOA Parc Tower"><img src="/images/logo-2-6-4.webp" alt="UOA Parc Tower" className="h-12 w-auto" /></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{menu.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}</nav>
    <details className="mobile-menu"><summary aria-label="Open menu"><span></span><span></span><span></span></summary><nav>{menu.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}</nav></details>
  </header>;
}
