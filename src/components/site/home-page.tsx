import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import homeData from "@/data/home.json";
import posts from "@/data/posts.json";
import { Header } from "./header";
import { Footer } from "./footer";

type Locale = "en" | "vi";
type Section = { id: string; headings: string[]; texts: string[]; images: {src:string;alt:string}[]; links: {label:string;href:string}[] };
const labels = { en: ["UOA Parc Tower", "Our Story", "Surrounded by the City's Icons", "Stacking Plan", "Premium Offices", "Key Features", "Certificates & Awards", "Register Your Interest", "Developer", "Our Partners", "News"], vi: ["UOA Parc Tower", "Câu chuyện thương hiệu", "Các công trình biểu tượng", "Cấu trúc phân tầng", "Văn phòng cao cấp", "Tiện ích", "Chứng nhận & giải thưởng", "Đăng ký nhận thông tin", "Chủ đầu tư", "Đối tác", "Tin tức"] };
const image = (item: Section["images"][number], className = "") => <Image key={item.src} src={item.src} alt={item.alt} width={1400} height={900} className={className} unoptimized />;
const newsFor = (locale: Locale) => posts.filter((post) => post.locale === locale).slice(0, 3);

export function homeMetadata(locale: Locale): Metadata {
 const data = homeData[locale]; return { title: data.title, description: data.description, openGraph: { title: data.title, description: data.description } };
}

export function HomePage({ locale }: { locale: Locale }) {
 const data = homeData[locale]; const sections = data.sections as Section[]; const [hero, story, city, plan, offices, features, awards, contact, developer, partners] = sections;
 const copy = locale === "vi" ? { contact: "Liên hệ", download: "Tải brochure", send: "Gửi thông tin", name: "Họ và tên", email: "Email", phone: "Số điện thoại", message: "Nội dung" } : { contact: "Contact us", download: "Download brochure", send: "Submit enquiry", name: "Full name", email: "Email", phone: "Phone number", message: "Message" };
 return <><Header locale={locale}/><main>
  <section id="home1" className="hero"><Image src={hero.images[0]?.src || "/images/frame-2144772764-1400x516.webp"} alt="UOA Parc Tower" fill priority unoptimized className="hero-image"/><div className="hero-shade"/><div className="hero-copy"><p className="eyebrow">{hero.headings[0]}</p><h1>{hero.texts[0]}</h1><a className="button-light" href="#home16">{copy.contact}<span>↗</span></a></div><a className="hero-download" href="/files/UOA-Leaflet-1.pdf" download>{copy.download} ↗</a></section>
  <section id="home2" className="section story"><div className="section-heading"><p className="eyebrow">{story.headings[0]}</p><h2>{story.headings[1]}</h2><p>{story.texts[0]}</p></div><div className="story-grid">{story.images.map((img,i)=><figure key={img.src} className={i===0?"story-feature":""}>{image(img)}{story.headings[i+2]&&<figcaption>{story.headings[i+2]}</figcaption>}</figure>)}</div></section>
  <section id="home4" className="section city"><div className="section-heading"><p className="eyebrow">{locale === "vi" ? "VỊ TRÍ TRUNG TÂM" : "A CONNECTED ADDRESS"}</p><h2>{city.headings[0]}</h2></div><div className="city-grid"><div className="map-frame">{image(city.images[0])}</div><ul>{city.texts.slice(0,9).map((text,i)=><li key={text}><span>{String(i+1).padStart(2,"0")}</span>{text}</li>)}</ul><div className="city-gallery">{city.images.slice(1,5).map((img)=>image(img))}</div></div></section>
  <section id="home5" className="section plan"><div className="plan-copy"><p className="eyebrow">{locale === "vi" ? "KHÔNG GIAN LINH HOẠT" : "DESIGNED FOR GROWTH"}</p><h2>{plan.headings[0]}</h2><p>{plan.texts[0]}</p>{plan.images.slice(0,4).map((img,i)=><div className="plan-legend" key={img.src}>{image(img)}<span>{plan.texts[i+1] || "Office levels"}</span></div>)}</div><div className="plan-visual">{image(plan.images[4] || plan.images[0])}</div></section>
  <section id="home7" className="section offices"><div className="section-heading"><p className="eyebrow">{locale === "vi" ? "KHÔNG GIAN LÀM VIỆC" : "A NEW WORKPLACE LANDMARK"}</p><h2>{offices.headings[0]}</h2><p>{offices.texts[0]}</p></div><div className="office-grid">{offices.images.map((img,i)=><figure key={img.src} className={i===0?"office-main":""}>{image(img)}{offices.headings[i+1]&&<figcaption>{offices.headings[i+1]}</figcaption>}</figure>)}</div><div className="stats">{offices.texts.slice(1,5).map((text,i)=><div key={i}><strong>{text}</strong><span>{offices.headings[i+1] || "Office details"}</span></div>)}</div></section>
  <section id="home13" className="section features"><div className="section-heading"><p className="eyebrow">{locale === "vi" ? "ĐẶC QUYỀN VĂN PHÒNG" : "THOUGHTFUL BY DESIGN"}</p><h2>{features.headings[0]}</h2><p>{features.texts[0]}</p></div><div className="feature-grid">{features.images.map((img,i)=><article key={img.src}>{image(img)}<p>{features.texts[i+1]}</p></article>)}</div></section>
  <section id="home15" className="section awards"><div><p className="eyebrow">{locale === "vi" ? "PHÁT TRIỂN BỀN VỮNG" : "BUILDING A BETTER FUTURE"}</p><h2>{awards.headings[0]}</h2></div><div className="award-grid">{awards.headings.slice(1).map((title,i)=><article key={title}>{image(awards.images[i])}<h3>{title}</h3><p>{awards.texts[i]}</p></article>)}</div></section>
  <section id="home16" className="section contact"><div className="contact-copy"><p className="eyebrow">{locale === "vi" ? "HÃY KẾT NỐI VỚI CHÚNG TÔI" : "LET'S START A CONVERSATION"}</p><h2>{contact.headings[0]}</h2><p>{contact.texts[0]}</p>{image(contact.images[0])}</div><form className="contact-form" action="mailto:nad.duyna@gmail.com" method="post" encType="text/plain"><label>{copy.name}<input name="name" required/></label><label>{copy.email}<input name="email" type="email" required/></label><label>{copy.phone}<input name="phone" type="tel"/></label><label>{copy.message}<textarea name="message" rows={3}/></label><button>{copy.send} ↗</button></form></section>
  <section id="home17_1" className="section developer"><span>{locale === "vi" ? "CHỦ ĐẦU TƯ" : "DEVELOPER"}</span>{image(developer.images[0])}{developer.links[0]&&<a href={developer.links[0].href}>{developer.links[0].label} ↗</a>}</section>
  <section id="home18" className="section partners"><p className="eyebrow">{locale === "vi" ? "ĐỐI TÁC DỰ ÁN" : "PROJECT PARTNERS"}</p><div>{partners.images.map((img,i)=><article key={img.src}>{image(img)}<span>{partners.headings[i]}</span></article>)}</div></section>
  <section id="news" className="section news"><div className="section-heading"><p className="eyebrow">{locale === "vi" ? "CẬP NHẬT TỪ PARC TOWER" : "THE LATEST FROM PARC TOWER"}</p><h2>{sections[10].headings[0]}</h2></div><div className="news-grid">{newsFor(locale).map((post,i)=><Link href={`/${locale === "vi" ? "vi/" : ""}news/${post.slug}/`} className="news-card" key={post.id}>{image(sections[10].images[i] || sections[10].images[0])}<time>{post.date}</time><h3>{post.title}</h3><span>Read more ↗</span></Link>)}</div></section>
 </main><Footer locale={locale}/></>;
}

export function ArticlePage({ slug, locale }: { slug: string; locale: Locale }) {
 const post = posts.find((item) => item.slug === slug && item.locale === locale);
 if (!post) return null;
 return <><Header locale={post.locale as Locale}/><main className="article-page"><Link className="article-back" href={post.locale === "vi" ? "/vi/trang-chu/" : "/"}>← {post.locale === "vi" ? "Trang chủ" : "Home"}</Link><p className="eyebrow">PARC TOWER · {post.date}</p><h1>{post.title}</h1><article className="article-body" dangerouslySetInnerHTML={{ __html: post.body }}/></main><Footer locale={post.locale as Locale}/></>;
}
