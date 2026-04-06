'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useGlobalLoader } from '@/shared/providers/GlobalLoaderContext';

type LinkWithLoadingProps = ComponentProps<typeof Link>;

export function LinkWithLoading({ 
  onClick, 
  ...props 
}: LinkWithLoadingProps) {
  const { startLoading } = useGlobalLoader();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    startLoading();
    onClick?.(e);
  };

  return <Link {...props} onClick={handleClick} />;
}
