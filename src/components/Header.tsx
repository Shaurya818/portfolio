import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header() {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const computeActive = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 260) {
        setActiveId('');
        return;
      }
      const marker = window.innerHeight * 0.34;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive);
    return () => {
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer) {
      if (mobileOpen) {
        drawer.removeAttribute('inert');
      } else {
        drawer.setAttribute('inert', '');
      }
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    window.setTimeout(() => menuBtnRef.current?.focus(), 40);
  };

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-5">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 sm:px-6 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
            scrolled
              ? 'border-[#edeff3]/12 bg-[#0b0c10]/82 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.48)]'
              : 'border-transparent bg-transparent'
          }`}
        >
          {/* Personal Monogram */}
          <a
            href="#top"
            className="btn-press group flex items-center gap-3 rounded-full py-1 pr-2 text-[#EDEFF3] focus-visible:outline-offset-4"
            aria-label={`${PROFILE.name} — back to top`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c8b084]/40 bg-[#14161b] font-display text-xs font-semibold tracking-wider text-[#dfd0b2] transition-colors duration-200 group-hover:border-[#c8b084]">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-sm font-medium tracking-[-0.01em] text-[#EDEFF3] sm:inline">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`btn-press relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    active ? 'text-[#EDEFF3]' : 'text-[#A4AAB8] hover:text-[#EDEFF3]'
                  }`}
                >
                  {active && (
                    <span
                      className="absolute inset-0 -z-10 rounded-full border border-[#c8b084]/25 bg-[#c8b084]/10 transition-opacity duration-200"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#contact"
              className="btn-press rounded-full border border-[#edeff3]/18 bg-[#14161b]/70 px-4 py-1.5 text-[13px] font-medium text-[#EDEFF3] hover:border-[#c8b084]/55 hover:text-[#dfd0b2]"
            >
              Let&apos;s talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-[#edeff3]/15 bg-[#14161b]/80 text-[#EDEFF3] md:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#040406]/78 backdrop-blur-sm md:hidden"
        data-open={mobileOpen}
        onClick={closeMobile}
        aria-hidden={!mobileOpen}
      />
      <aside
        ref={drawerRef}
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!mobileOpen}
        data-open={mobileOpen}
        className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-[min(86vw,340px)] flex-col justify-between border-l border-[#edeff3]/12 bg-[#0d0e12] p-6 md:hidden"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#edeff3]/10 pb-5">
            <span className="font-display text-base font-semibold text-[#EDEFF3]">
              {PROFILE.name}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMobile}
              aria-label="Close navigation menu"
              className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-[#edeff3]/15 bg-[#15171c] text-[#EDEFF3]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`btn-press flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-display font-medium transition-colors ${
                    active
                      ? 'bg-[#c8b084]/12 text-[#dfd0b2]'
                      : 'text-[#A4AAB8] hover:bg-[#15171c] hover:text-[#EDEFF3]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#c8b084]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#edeff3]/10 pt-5">
          <p className="text-xs leading-relaxed text-[#A4AAB8]">{PROFILE.availability}</p>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="btn-press mt-3 inline-flex items-center text-sm font-medium text-[#dfd0b2]"
          >
            {PROFILE.contact.email}
          </a>
        </div>
      </aside>
    </>
  );
}
