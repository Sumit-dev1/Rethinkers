/** Primary navigation, in Figma NavBar order. */
export const NAV_LINKS = [
  { label: 'Ventures', to: '/ventures' },
  { label: 'Advisory', to: '/advisory' },
  { label: 'Capital', to: '/firm#pillar-niraga' },
  { label: 'Ecosystem', to: '/ecosystem' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/firm' },
] as const;

export const INQUIRY_FORM_PATH = '/contact#inquiry-form';

/** Whether a nav link is the current page (hash-aware for /firm sections). */
export function isNavActive(to: string, pathname: string, hash: string) {
  const [path, anchor] = to.split('#');
  if (anchor) return pathname === path && hash === `#${anchor}`;
  if (path === '/firm') {
    const onFirm = pathname === '/firm' && hash !== '#pillar-niraga' && hash !== '#pillar-astute';
    return onFirm || pathname === '/leadership';
  }
  return pathname === path || pathname.startsWith(`${path}/`);
}
