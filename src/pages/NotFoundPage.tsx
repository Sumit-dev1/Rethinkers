import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Section } from '../components/ui/Section';
import { buttonClasses } from '../components/ui/buttonStyles';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on Rethinkers Advisory LLP."
      />

      <Section>
        <div className="max-w-xl">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-4 text-[38px] leading-[1.1] sm:text-[48px]">Page not found.</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-fg-soft">
            We couldn&rsquo;t find{' '}
            <code className="break-all rounded-tag border border-line bg-sand px-2 py-0.5 text-[14px] text-fg">
              {pathname}
            </code>
            . Use the links below to continue.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className={buttonClasses('primary', 'light')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return home</span>
            </Link>
            <Link to="/advisory" className={buttonClasses('secondary', 'light')}>
              Advisory
            </Link>
            <Link to="/contact#inquiry-form" className={buttonClasses('secondary', 'light')}>
              Partner With Us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
