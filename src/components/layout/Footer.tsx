import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_CONFIG } from '../../data/siteConfig';
import { Wordmark } from './Wordmark';
import { INQUIRY_FORM_PATH, NAV_LINKS } from './navLinks';

const GROUP = [
  { label: 'Astute Group', to: '/firm#pillar-astute' },
  { label: 'Rethinkers Advisory', to: '/firm' },
  { label: 'Niraga Capital', to: '/firm#pillar-niraga' },
];

const OFFICES = [
  { name: 'Indore · HQ', detail: 'Madhya Pradesh, India' },
  { name: 'Mumbai', detail: 'Maharashtra, India' },
  { name: 'UAE', detail: 'Niraga Capital office' },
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
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[320px_1fr_1fr_1fr_220px] lg:gap-12">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <Link to="/" aria-label="Rethinkers Advisory LLP — Home" className="inline-flex min-h-[44px] items-center self-start">
              <Wordmark />
            </Link>
            <p className="text-body-sm text-body">
              A venture studio and strategic advisory firm promoted by the Astute Group. Building technology-led
              ventures from ideation to exit since 2003.
            </p>
            <p className="text-body-sm text-brand">&ldquo;{SITE_CONFIG.tagline}&rdquo;</p>
          </div>

          <Column title="Group">
            <nav aria-label="Footer — group" className="flex flex-col">
              {GROUP.map((item) => (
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
