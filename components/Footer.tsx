import { NAV, SITE } from "@/lib/content";
import { Mark } from "./Mark";
import { Btn, TLink } from "./Links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <p className="footer__lead">A Christian, holiness and missional church in Gatenga, Kigali.</p>
            <Btn href="/visit/" variant="btn--gold">
              Plan your visit
            </Btn>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <TLink href={n.href}>{n.label}</TLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener">
                  Instagram {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@nazarenegatenga" target="_blank" rel="noopener">
                  YouTube · Nazarene TV
                </a>
              </li>
              <li>
                Gatenga, Kicukiro
                <br />
                Kigali, Rwanda
              </li>
              <li>Sundays · {SITE.serviceTime}</li>
            </ul>
          </div>
          <div>
            <h4>Global church</h4>
            <ul>
              <li><a href="https://nazarene.org/" target="_blank" rel="noopener">nazarene.org</a></li>
              <li><a href="https://nazarene.org/what-we-believe/" target="_blank" rel="noopener">What we believe</a></li>
              <li><a href="https://nazarene.org/nyi/" target="_blank" rel="noopener">Nazarene Youth</a></li>
              <li><a href="https://nazarene.org/nmi/" target="_blank" rel="noopener">Nazarene Missions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__big" aria-hidden="true">
          <Mark />
          <span>Gatenga</span>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {SITE.fullName} · Part of the global{" "}
            <a href="https://nazarene.org/" target="_blank" rel="noopener">Church of the Nazarene</a>
          </span>
          <span>Holiness unto the Lord</span>
        </div>
      </div>
    </footer>
  );
}
