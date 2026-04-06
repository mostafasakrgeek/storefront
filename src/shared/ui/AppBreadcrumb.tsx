'use client';

import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Fragment } from 'react/jsx-runtime';

interface BreadcrumbEntry {
  title: string | React.ReactNode;
  href?: string; // omit href on the last (active) item
}

interface AppBreadcrumbProps {
  items: BreadcrumbEntry[];
}

export default function AppBreadcrumb({ items }: AppBreadcrumbProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* Home icon — always first */}
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link
              href="/"
              className="flex items-center gap-1 text-[#323232] hover:text-foreground"
              aria-label="Home"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="18"
                viewBox="0 0 20 18"
                fill="none"
              >
                <path
                  d="M7.96903 17.191V11.1236H11.9535V17.191H16.9342V9.10112H19.9226L9.96129 0L0 9.10112H2.98839V17.191H7.96903Z"
                  fill="#323232"
                />
              </svg>
              <span className="sr-only">Home</span>
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <Fragment key={index}>
              <BreadcrumbSeparator className="text-[#323232]" />

              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <BreadcrumbPage className="sm:max-w-[700px] min-w-[200px] max-w-[220px] md:max-w-[700px] md:min-w-[250px] truncate font-medium text-[#323232]">
                    {item.title}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={item.href} className="text-[#323232] hover:text-foreground">
                      {item.title}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
