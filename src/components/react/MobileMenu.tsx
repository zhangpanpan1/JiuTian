import * as React from 'react';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { NAV, SITE } from '@/lib/site';

export function MobileMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="打开导航菜单"
          className="flex size-11 items-center justify-center text-ink transition-colors hover:text-vermilion lg:hidden"
        >
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="border-ink/15 bg-paper p-0">
        <SheetHeader className="border-b border-ink/10 px-7 pb-6 pt-7">
          <SheetTitle className="flex items-center gap-3 text-xl">
            <span className="seal seal--sm">九</span>
            九天华章
          </SheetTitle>
          <SheetDescription className="font-mono text-[10px] tracking-[0.32em] text-stone">
            JIUTIAN HUAZHANG
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-1 flex-col px-7 py-4" aria-label="移动端导航">
          {NAV.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline justify-between gap-6 border-b border-ink/10 py-4"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[10px] text-stone/60">0{index + 1}</span>
                <span className="font-display text-2xl tracking-wide transition-colors group-hover:text-vermilion">
                  {item.label}
                </span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-stone/60">{item.en}</span>
            </a>
          ))}
        </nav>
        <div className="border-t border-ink/10 px-7 py-6">
          <a href="/contact" onClick={() => setOpen(false)} className="btn btn-ink w-full">
            合作洽谈
          </a>
          <p className="mt-5 text-xs tracking-[0.08em] text-stone">{SITE.email}</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
