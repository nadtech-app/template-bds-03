import Link from "next/link";
import Image from "next/image";
import posts from "@/data/posts.json";
import { Header } from "./header";
import { Footer } from "./footer";

export function CategoryPage({ locale }: { locale: "en" | "vi" }) {
 const entries = posts.filter((post) => post.locale === locale);
 return <><Header locale={locale}/><main className="article-page"><p className="eyebrow">PARC TOWER · {locale === "vi" ? "TIN TỨC" : "NEWS"}</p><h1>{locale === "vi" ? "Tin tức" : "News & Updates"}</h1><div className="news-grid">{entries.map((post,i)=><Link className="news-card" href={`/${locale === "vi" ? "vi/" : ""}news/${post.slug}/`} key={post.id}><Image src={i===0?"/images/event-photo-scaled-1-1233x800.webp":"/images/sky5535-enhanced-nr-scaled-1-1278x800.webp"} alt="" width={800} height={500} unoptimized/><time>{post.date}</time><h3>{post.title}</h3></Link>)}</div></main><Footer locale={locale}/></>;
}
