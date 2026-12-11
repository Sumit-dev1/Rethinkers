import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_CONFIG } from '../../data/siteConfig';
import { Wordmark } from './Wordmark';
import { INQUIRY_FORM_PATH, NAV_LINKS } from './navLinks';

const SERVICES = [
  { label: 'Startup Fundraising', to: '/contact?track=fundraising#inquiry-form' },
  { label: 'Fund of Funds (FoF) Setup', to: '/contact?track=fof#inquiry-form' },
  { label: 'Family House Setup & Advisory', to: '/contact?track=family#inquiry-form' },
];

const OFFICES = [
  { name: 'Indore · HQ', detail: 'Madhya Pradesh, India' },
  { name: 'Mumbai', detail: 'Maharashtra, India' },
  { name: 'UAE', detail: 'UAE Office' },
];

const linkClass = 'inline-flex min-h-[36px] items-center px-1 text-label-sm text-body transition-colors hover:text-brand';

function Column({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <p className="label text-muted">{title}</p>
      {children}
    </div>
  );
}

/** Figma Component/Footer — Breakpoint=Desktop (5 columns) and Breakpoint=Mobile (stacked). */
export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-x pb-10 pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,220px)] lg:gap-12">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <Link to="/" aria-label="Rethinkers Advisory LLP — Home" className="inline-flex min-h-[44px] items-center self-start">
              <Wordmark />
            </Link>
            <p className="text-body-sm text-body">
              A consulting and capital advisory firm for startup founders, fund managers and family business
              houses. Promoted by the Astute Group.
            </p>
            <p className="text-body-sm text-brand">&ldquo;{SITE_CONFIG.tagline}&rdquo;</p>
          </div>

          <Column title="Services">
            <nav aria-label="Footer — services" className="flex flex-col">
              {SERVICES.map((item) => (
                <Link key={item.label} to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </Column>

          <Column title="Explore">
            <nav aria-label="Footer — explore" className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <Link key={item.label} to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </Column>

          <Column title="Offices">
            {OFFICES.map((o) => (
              <div key={o.name}>
                <p className="text-label-sm text-heading">{o.name}</p>
                <p className="text-body-sm text-muted">{o.detail}</p>
              </div>
            ))}
          </Column>

          <Column title="Contact">
            <div className="flex flex-col">
              {CONTACT_EMAIL && (
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
                  {CONTACT_EMAIL}
                </a>
              )}
              <Link to="/mandates" className={linkClass}>
                All mandates
              </Link>
              <Link to={INQUIRY_FORM_PATH} className={linkClass}>
                Start a conversation
              </Link>
            </div>
          </Column>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-body-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Rethinkers Advisory LLP. All rights reserved.</p>
          <p>Part of the Astute Group · {SITE_CONFIG.footprint}</p>
        </div>
      </div>
    </footer>
  );
}
