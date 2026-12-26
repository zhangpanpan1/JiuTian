import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase',
  {
    variants: {
      variant: {
        default: 'border-ink/20 bg-transparent text-ink/70',
        vermilion: 'border-vermilion/30 bg-vermilion/10 text-vermilion',
        light: 'border-paper/20 bg-paper/10 text-paper/80',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Badge({ className, variant, ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
