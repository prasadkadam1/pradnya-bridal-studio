import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import ShinyText from '../ui/ShinyText';
import PillNav, { type PillNavItem } from '../ui/PillNav';
import { StaggeredMenu, type StaggeredMenuItem } from '../ui/StaggeredMenu';
import studioLogo from '../../assets/studio-logo.png';
import makeupLogo from '../../assets/ChatGPT Image Jun 28, 2026, 12_05_49 PM.png';
import { MEHENDI_ENABLED } from '../../config/siteFeatures';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/before-after', label: 'Transformations' },
  { path: '/packages', label: 'Packages' },
  { path: '/about', label: 'About' },
  { path: '/testimonials', label: 'Reviews' },
  { path: '/contact', label: 'Contact' },
];

const callHref = 'tel:+917050500350';
const whatsappHref = 'https://wa.me/917050500350?text=Hi%20Pradnya,%20I%20would%20like%20to%20book%20a%20consultation.';

const pillNavItems: PillNavItem[] = NAV_ITEMS.map(({ path, label }) => ({ href: path, label }));
const staggeredMenuItems: StaggeredMenuItem[] = NAV_ITEMS.map(({ path, label }) => ({
  label,
  ariaLabel: `Navigate to ${label}`,
  link: path,
}));

const RouterNavLink: React.FC<React.ComponentPropsWithoutRef<'a'> & { href?: string }> = ({
  href = '/',
  ...props
}) => <NavLink to={href} {...props} />;

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const activeHref = NAV_ITEMS.find(({ path }) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`)
  )?.path;

  const logoBlock = (className: string, iconClassName: string, titleClassName: string, subtitleClassName: string) => (
    <Link to="/" className={`flex min-w-0 items-center gap-3 ${className}`}>
      <span className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-gold/35 bg-brand-beige shadow-sm ${iconClassName}`} aria-hidden="true">
        <img src={MEHENDI_ENABLED ? studioLogo : makeupLogo} alt="" className="h-full w-full object-cover" />
      </span>

      <span className="flex min-w-0 flex-col justify-center leading-none">
        <ShinyText
          className={`truncate font-serif font-bold tracking-[0.24em] ${titleClassName}`}
          color="#4A1F3D"
          shineColor="#E9D5B7"
          speed={2.8}
          delay={1.5}
          shineWidth={42}
          glow={0.15}
          trigger="loop"
        >
          PRADNYA
        </ShinyText>
        <span className={`mt-1 truncate font-sans uppercase text-brand-gold-dark ${subtitleClassName}`}>
          {MEHENDI_ENABLED ? 'Bridal Beauty Studio' : 'Bridal Makeup Studio'}
        </span>
      </span>
    </Link>
  );

  const actionButtons = (
    <div className="flex min-w-0 items-center justify-end gap-2">
      <a
        href={callHref}
        className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold/10 hover:shadow-md"
        title="Call Studio"
        aria-label="Call Studio"
      >
        <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-brand-gold/20 px-4 text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-brand-green-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/35 hover:shadow-md"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>

      <Link
        to="/availability"
        className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full px-4 text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-brand-green-dark gold-luxury-button shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
      >
        Book Consultation
      </Link>
    </div>
  );

  const mobileMenuFooter = (
    <div className="grid grid-cols-1 gap-3">
      <a
        href={callHref}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-gold/25 px-5 text-xs font-sans font-semibold tracking-[0.22em] uppercase text-brand-green-dark transition-all duration-300 hover:bg-brand-gold/5"
      >
        <Phone className="h-4 w-4" />
        Call Studio
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-gold/20 px-5 text-xs font-sans font-semibold tracking-[0.22em] uppercase text-brand-green-dark transition-all duration-300 hover:shadow-md"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp Inquiry
      </a>

      <Link
        to="/availability"
        className="inline-flex h-12 items-center justify-center rounded-full px-5 text-xs font-sans font-semibold tracking-[0.22em] uppercase text-brand-green-dark gold-luxury-button shadow-md transition-all duration-300 hover:-translate-y-0.5"
      >
        Book Consultation
      </Link>
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-brand-gold/15 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-ivory/90 shadow-md backdrop-blur-xl'
          : 'bg-brand-ivory/96 shadow-sm backdrop-blur-xl'
      }`}
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold/70 to-transparent" />

      <div className="h-20 lg:hidden" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:flex flex-col gap-4 py-4 xl:py-5">
          <div className="flex items-center justify-between gap-6">
            {logoBlock('min-w-0', 'h-8 w-8', 'text-[1.18rem] 2xl:text-[1.26rem]', 'text-[10px] 2xl:text-[11px] tracking-[0.34em]')}
            {actionButtons}
          </div>

          <nav className="flex items-center justify-center" aria-label="Primary">
            <PillNav
              items={pillNavItems}
              activeHref={activeHref}
              linkComponent={RouterNavLink}
              theme="light"
              layout="joined"
              size="sm"
              surface="glass"
              hoverEffect="fill"
              indicator="dot"
              highlightColor="#B76E79"
              highlightTextColor="#2C0D20"
              barColor="rgba(255, 248, 243, 0.96)"
              textColor="#4A1F3D"
              collapse="never"
              ariaLabel="Primary navigation"
            />
          </nav>
        </div>
      </div>

      <div className="lg:hidden">
        <StaggeredMenu
          position="right"
          colors={['#4A1F3D', '#673D5A', '#B76E79']}
          items={staggeredMenuItems}
          displayItemNumbering={false}
          socialItems={[{ label: 'Instagram', link: 'https://instagram.com/pradnyabridal' }]}
          logo={logoBlock('min-w-0', 'h-6 w-6', 'text-[1rem]', 'text-[8px] tracking-[0.3em]')}
          footer={mobileMenuFooter}
          menuButtonColor="#4A1F3D"
          openMenuButtonColor="#4A1F3D"
          accentColor="#B76E79"
          panelColor="#FFF8F3"
          isFixed
          onItemClick={(item) => navigate(item.link)}
          onMenuOpen={() => setIsOpen(true)}
          onMenuClose={() => setIsOpen(false)}
        />
      </div>
    </header>
  );
};

export default Header;
