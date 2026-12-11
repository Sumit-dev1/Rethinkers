import { MouseEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { buttonClasses } from '../ui/buttonStyles';
import { MobileDrawer } from './MobileDrawer';
import { Wordmark } from './Wordmark';
import { INQUIRY_FORM_PATH, NAV_LINKS, isNavActive } from './navLinks';

export { INQUIRY_FORM_PATH };

/** Figma Component/NavBar — Breakpoint=Desktop (links + CTA) and Breakpoint=Mobile (menu button). */
export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // On /contact the CTA targets the form already on screen, so scroll to it directly.
  const handleCtaClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/contact') {
      e.preventDefault();
      document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navigate(INQUIRY_FORM_PATH, { replace: true });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md">
        <div className="container-x flex min-h-[68px] items-center justify-between gap-4 lg:min-h-[96px]">
          <Link to="/" className="inline-flex min-h-[44px] min-w-0 items-center rounded-sm" aria-label="Rethinkers Advisory LLP — Home">
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.to, pathname, hash);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b-2 px-1 text-label-sm transition-colors ${
                    active ? 'border-brand text-heading' : 'border-transparent text-body hover:text-brand'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to={INQUIRY_FORM_PATH}
              onClick={handleCtaClick}
              className={buttonClasses('primary', 'light', 'hidden min-h-[56px] py-4 sm:inline-flex')}
            >
              Start a conversation
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-canvas text-heading transition-colors hover:bg-subtle xl:hidden"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-haspopup="dialog"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
