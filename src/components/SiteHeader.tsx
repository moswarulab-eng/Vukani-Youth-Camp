import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../data/campData';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'about', label: 'Charter' },
  { id: 'activities', label: 'Programs' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'directions', label: 'Directions' },
];

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl font-semibold tracking-tight text-foreground whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Vukani Youth Camp
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`link-underline text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
                  active ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('bookings')}
            className="hidden rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground whitespace-nowrap shrink-0 transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-block"
          >
            Plan a Visit
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid h-11 w-11 place-items-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-border/60 py-2 text-left text-sm whitespace-nowrap shrink-0 ${
                    active ? 'font-semibold text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs font-medium text-accent">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('bookings')}
              className="mt-3 min-h-[44px] w-full rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground whitespace-nowrap shrink-0"
            >
              Plan a Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
