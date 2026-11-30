import type { Metadata } from "next";
import contact from "@/data/contact.json";
import news from "@/data/news.json";
import { Behaviors } from "./behaviors";
import { Footer } from "./footer";

export type PageData = {
  route: string;
  lang: string;
  title: string;
  description: string;
  ogImage: string;
  homeUrl: string;
  i18n: Record<string, string>;
  ttI18n: Record<string, string>;
  preloader: string;
  sideNav: string;
  sections: { id: string; html: string }[];
  newsPopup: string;
};

export const pageMetadata = (p: PageData): Metadata => ({
  title: p.title,
  description: p.description || undefined,
  openGraph: { title: p.title, description: p.description || undefined, images: p.ogImage ? [p.ogImage] : undefined },
  alternates: { canonical: p.route, languages: { en: "/", vi: "/vi/trang-chu/" } },
});

// Section markup is the original theme's HTML (cleaned + localized at extraction time) so the
// original CSS and scripts apply unchanged; React never re-renders inside it.
export function SitePage({ page }: { page: PageData }) {
  const locale = page.lang.startsWith("vi") ? "vi" : "en";
  return (
    <div className="trevi-page">
      {page.preloader && <div dangerouslySetInnerHTML={{ __html: page.preloader }} />}
      <a className="skip-link screen-reader-text" href="#main">Skip to content</a>
      <div id="wrapper">
        <div dangerouslySetInnerHTML={{ __html: page.sideNav }} />
        <main id="main" dangerouslySetInnerHTML={{ __html: page.sections.map((s) => s.html).join("\n") }} />
        <Footer locale={locale} />
      </div>
      <div dangerouslySetInnerHTML={{ __html: page.newsPopup }} />
      {news
        .filter((n) => n.locale === locale)
        .map((n) => (
          <template key={n.id} data-news-id={n.id} dangerouslySetInnerHTML={{ __html: n.html }} />
        ))}
      <Behaviors i18n={page.i18n} ttI18n={page.ttI18n} email={contact.email} />
    </div>
  );
}
