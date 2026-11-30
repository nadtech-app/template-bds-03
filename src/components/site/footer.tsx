/* eslint-disable @next/next/no-img-element -- static local .webp files, sized by the original theme CSS */
import contact from "@/data/contact.json";
import footer from "@/data/footer.json";

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Footer({ locale }: { locale: "en" | "vi" }) {
  const t = footer[locale];
  return (
    <footer id="footer" className="footer-wrapper site-footer">
      <div className="grid-container">
        <div className="footer-top">
          <div className="footer-logo">
            <a href={t.home}>
              <img src={footer.logo} alt={contact.company} />
            </a>
          </div>
          <div className="footer-col footer-address" data-aos="fade-up">
            <span className="footer-label">{t.information}</span>
            <p>
              {t.address}: <a href={contact.mapUrl} target="_blank" rel="noopener">{contact.address}</a>
              <br />
              Hotline: <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
              <br />
              Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
          <div className="footer-col footer-social" data-aos="fade-up" data-aos-delay="100">
            <span className="footer-label">{t.followUs}</span>
            <ul className="footer-social-list">
              <li><a href={contact.facebook} target="_blank" rel="noopener">Facebook</a></li>
              <li><a href={contact.zalo} target="_blank" rel="noopener">Zalo</a></li>
            </ul>
          </div>
          <div className="footer-col footer-cta" data-aos="fade-up" data-aos-delay="200">
            <a className="brochure-btn" href={footer.leaflet} download="">
              <span>{t.leafletTop}</span>
              <DownloadIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-uoa">
        <div className="grid-container">
          <div className="footer-uoa__grid">
            <div className="footer-uoa__col">
              <p className="footer-uoa__title">{t.companyTitle}</p>
              <p>
                {contact.company}
                <br />
                <a href={contact.mapUrl} target="_blank" rel="noopener">{contact.address}</a>
              </p>
              <p>
                <span className="info">Email:</span> <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <br />
                <span className="info">{t.phone}:</span> <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
                <br />
                <span className="info">Zalo:</span> <a href={contact.zalo} target="_blank" rel="noopener">{contact.phoneDisplay}</a>
              </p>
            </div>
            <div className="footer-uoa__col">
              <p className="footer-uoa__title">{t.aboutTitle}</p>
              <ul className="footer-uoa__menu">
                {t.menu.map(([label, href]) => (
                  <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-uoa__col footer-uoa__news">
              <p className="footer-uoa__title">{t.newsletter}</p>
              <div className="footer-uoa__form">
                <div className="wpcf7 js">
                  <form action="#" method="post" className="wpcf7-form init" noValidate>
                    <span className="wpcf7-form-control-wrap">
                      <input className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email" autoComplete="email" placeholder={t.emailPlaceholder} type="email" name="email" />
                    </span>
                    <input className="wpcf7-form-control wpcf7-submit has-spinner" type="submit" value={t.subscribe} />
                    <div className="wpcf7-response-output" />
                  </form>
                </div>
              </div>
              <img className="footer-uoa__logo" src={footer.uoaLogo} alt="UOA Group" />
              <div className="footer-uoa__social">
                <span>{t.followShort}</span>
                <ul>
                  <li><a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook"><img src={footer.fbIcon} alt="" /></a></li>
                </ul>
              </div>
              <p className="footer-uoa__copy">{t.copyright}</p>
            </div>
            <div className="footer-uoa__col footer-uoa__leaflet">
              <a className="brochure-btn" href={footer.leaflet} target="_blank" rel="noopener" download="">
                <span>{t.leafletBottom}</span>
                <DownloadIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
      <p className="m-0 border-t border-white/10 bg-[var(--main-cl,#162531)] px-4 py-3 text-center text-xs tracking-wide text-white/70">
        Design &amp; development by <a href={contact.website} target="_blank" rel="noopener" className="underline-offset-2 hover:underline">NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
      </p>
    </footer>
  );
}
