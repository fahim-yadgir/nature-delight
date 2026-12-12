// Page footer (no animation, so it can stay a normal server component).
import { company } from "@/data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <h4>{company.name}</h4>
          <p>
            {company.address[0]}<br />{company.address[1]}
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            Customer care: {company.phone}<br />{company.email}
          </p>
        </div>
        <div>
          <h4>Official website</h4>
          <p>
            <a href={company.website} target="_blank" rel="noopener noreferrer">{company.websiteLabel}</a>
          </p>
        </div>
      </div>
      <p className="copy-line">
        Website concept built from the company&apos;s public profile. Figures are company-reported.
      </p>
    </footer>
  );
}
