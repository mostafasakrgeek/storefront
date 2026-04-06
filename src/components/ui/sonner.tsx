'use client';

import * as React from 'react';
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const Toaster: React.FC<ToasterProps> = (props) => {
  const { resolvedTheme, theme = 'system' } = useTheme();

  const currentTheme =
    (resolvedTheme && resolvedTheme !== 'system' ? resolvedTheme : theme) === 'dark'
      ? 'dark'
      : 'light';

  return (
    <Sonner
      {...props}
      closeButton={true}
      theme={currentTheme as ToasterProps['theme']}
      className="toaster group
        [&_[data-sonner-toast]]:!bg-white
        dark:[&_[data-sonner-toast]]:!bg-zinc-900
        [&_[data-sonner-toast]]:!text-zinc-900
        dark:[&_[data-sonner-toast]]:!text-zinc-100
        [&_[data-sonner-toast]]:!border-zinc-200
        dark:[&_[data-sonner-toast]]:!border-zinc-800

        [&_[data-sonner-toast][data-type=success]]:!bg-emerald-50
        dark:[&_[data-sonner-toast][data-type=success]]:!bg-emerald-950
        [&_[data-sonner-toast][data-type=success]]:!text-emerald-700
        dark:[&_[data-sonner-toast][data-type=success]]:!text-emerald-100
        [&_[data-sonner-toast][data-type=success]]:!border-emerald-200
        dark:[&_[data-sonner-toast][data-type=success]]:!border-emerald-700

        [&_[data-sonner-toast][data-type=info]]:!bg-sky-50
        dark:[&_[data-sonner-toast][data-type=info]]:!bg-sky-950
        [&_[data-sonner-toast][data-type=info]]:!text-sky-800
        dark:[&_[data-sonner-toast][data-type=info]]:!text-sky-100
        [&_[data-sonner-toast][data-type=info]]:!border-sky-200
        dark:[&_[data-sonner-toast][data-type=info]]:!border-sky-700

        [&_[data-sonner-toast][data-type=error]]:!bg-rose-50
        dark:[&_[data-sonner-toast][data-type=error]]:!bg-rose-950
        [&_[data-sonner-toast][data-type=error]]:!text-rose-700
        dark:[&_[data-sonner-toast][data-type=error]]:!text-rose-100
        [&_[data-sonner-toast][data-type=error]]:!border-rose-200
        dark:[&_[data-sonner-toast][data-type=error]]:!border-rose-700

        [&_[data-sonner-toast][data-type=warning]]:!bg-amber-50
        dark:[&_[data-sonner-toast][data-type=warning]]:!bg-amber-950
        [&_[data-sonner-toast][data-type=warning]]:!text-amber-600
        dark:[&_[data-sonner-toast][data-type=warning]]:!text-amber-200
        [&_[data-sonner-toast][data-type=warning]]:!border-amber-200
        dark:[&_[data-sonner-toast][data-type=warning]]:!border-amber-700
      "
      icons={{
        success: <CircleCheckIcon className="size-5 text-emerald-600 dark:text-emerald-200" />,
        info: <InfoIcon className="size-5 text-sky-700 dark:text-sky-300" />,
        warning: <TriangleAlertIcon className="size-5 text-amber-600 dark:text-amber-200" />,
        error: <OctagonXIcon className="size-5 text-rose-700 dark:text-rose-200" />,
        loading: <Loader2Icon className="size-5 animate-spin text-zinc-500 dark:text-zinc-300" />,
      }}
      style={
        {
          '--border-radius': 'var(--radius, 8px)',
          marginTop: '50px',
        } as React.CSSProperties
      }
    />
  );
};

export { Toaster };
