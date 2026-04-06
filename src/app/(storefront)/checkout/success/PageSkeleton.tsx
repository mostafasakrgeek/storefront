import Skeleton from '@/shared/ui/Skeleton';
import React from 'react';

function PageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-12">
      <div className="space-y-6">
        <header className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-25 w-25 items-center justify-center rounded-full bg-muted">
            <Skeleton width={24} height={24} lines={1} />
          </div>
          <Skeleton width={240} height={24} lines={1} className="mx-auto" />
          <Skeleton width={360} height={16} lines={1} className="mx-auto" />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded border border-border bg-background">
              <div className="h-10 bg-muted px-6 py-2" />
              <div className="space-y-3 p-6">
                <Skeleton width="40%" height={14} lines={1} />
                <Skeleton width="100%" height={14} lines={1} />
                <Skeleton width="100%" height={14} lines={1} />
                <Skeleton width="80%" height={14} lines={1} />
              </div>
            </div>
            <div className="rounded border border-border bg-background">
              <div className="h-10 bg-muted px-6 py-2" />
              <div className="space-y-3 p-6">
                <Skeleton width="30%" height={14} lines={1} />
                <Skeleton width="100%" height={14} lines={1} />
              </div>
            </div>
          </div>

          <div className="rounded border border-border bg-background">
            <div className="h-10 bg-muted px-6 py-2" />
            <div className="space-y-4 p-6">
              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index} className="flex justify-between">
                  <Skeleton width="45%" height={14} lines={1} />
                  <Skeleton width="25%" height={14} lines={1} />
                </div>
              ))}
              <Skeleton width="100%" height={1} className="bg-border" />
              <div className="flex justify-between">
                <Skeleton width="40%" height={16} lines={1} />
                <Skeleton width="30%" height={16} lines={1} />
              </div>
              <Skeleton width="100%" height={42} lines={1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageSkeleton;
