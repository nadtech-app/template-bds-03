import footer from "@/data/footer.json";
import contact from "@/data/contact.json";

export function Footer() {
  const text = footer.vi;
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><img src={footer.logo} alt="UOA Parc Tower"/><p>{contact.address}</p></div><div><h2>{text.companyTitle}</h2><p><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a><br/><a href={`mailto:${contact.email}`}>{contact.email}</a></p></div><div><h2>{text.aboutTitle}</h2><ul>{text.menu.map(([label, href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></div><div><h2>{text.newsletter}</h2><form className="newsletter-form" action={`mailto:${contact.email}`} method="post" encType="text/plain"><label className="sr-only" htmlFor={"newsletter"}>{text.emailPlaceholder}</label><input id={"newsletter"} name="email" type="email" placeholder={text.emailPlaceholder} required/><button>{text.subscribe} ↗</button></form><img className="footer-uoa-logo" src={footer.uoaLogo} alt="UOA Group"/><h2>{text.followUs}</h2><a href={contact.facebook} aria-label="Facebook"><img className="footer-social-icon" src={footer.fbIcon} alt=""/></a></div></div><div className="footer-bottom"><span>{text.copyright}</span><span>Design &amp; development by <a href="https://nadtech.app/">NAD</a>.</span></div></footer>;
}
