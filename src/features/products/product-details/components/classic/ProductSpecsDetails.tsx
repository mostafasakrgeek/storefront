'use client';

import React from 'react';
import type { Product, ProductVariation } from '@/features/products/product-details/types';
import ProductSpecifications from './ProductSpecifications';
import ProductQA from './ProductQA';
import ReviewList from './ReviewList';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { useQuestions, useReviews } from '../../hooks';
import { sanitizeAndParseHtml } from '@/shared/utils/sanitizeHtml';

interface ProductSpecsDetailsProps {
  productId: string;
  productData?: Product;
  matchedVariation?: ProductVariation | null;
}

export default function ProductSpecsDetails({
  productId,
  productData,
  matchedVariation,
}: ProductSpecsDetailsProps) {
  // Filter tabs to get only 'tab' type (not 'block' which goes to policy section)
  const tabItems = productData?.tabs?.filter((tab) => tab.type === 'tab') || [];
  const staticTabs = ['REVIEWS', 'Q&A'];
  const defaultTabValue =
    tabItems.find((t) => t.key === 'description')?.key.toUpperCase() ||
    tabItems[0]?.key.toUpperCase() ||
    'REVIEWS';

  return (
    <div className="col-span-8 bg-white rounded shadow pt-6 min-h-[200px]">
      <Tabs defaultValue={defaultTabValue}>
        {/* Tabs Navigation */}
        <TabsList
          variant="line"
          className="
            border-b w-full justify-start gap-5 sm:gap-6 
            px-2 sm:px-4 bg-transparent
            overflow-x-auto whitespace-nowrap scrollbar-hide
            cursor-pointer
          "
        >
          {/* Dynamic tabs from API */}
          {tabItems.map((tab) => (
            <TabsTrigger
              key={tab.key}
              value={tab.key.toUpperCase()}
              className="
                text-gray-600
                pb-5 cursor-pointer
              "
            >
              {tab.title.toUpperCase()}
            </TabsTrigger>
          ))}

          {/* Static tabs */}
          {staticTabs.map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="
                text-gray-600
                pb-5 cursor-pointer
              "
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Dynamic Tabs from API */}
        {tabItems.map((tab) => (
          <TabsContent
            key={tab.key}
            value={tab.key.toUpperCase()}
            className="pt-6 px-4 sm:px-6 text-sm text-gray-700"
          >
            <div className="max-w-3xl">
              <h3 className="mb-4 text-black font-medium text-md">{tab.title}</h3>
              <div className=" flex flex-col gap-2  pb-5 [&_table]:w-full [&_table]:flex [&_table]:flex-col [&_table]:gap-2 [&_thead]:hidden [&_tbody]:flex [&_tbody]:flex-col [&_tbody]:gap-2 [&_tr]:flex [&_tr]:w-full [&_tr]:items-center [&_tr]:justify-center [&_tr]:gap-2 [&_tr:nth-child(odd)]:bg-gray-100  [&_tr:nth-child(odd)]:px-4 [&_tr:nth-child(even)]:bg-white  [&_tr:nth-child(even)]:px-4 [&_tr]:rounded-md [&_td:first-child]:px-5 [&_td:first-child]:py-3 [&_td:first-child]:text-sm [&_td:first-child]:text-black [&_td:first-child]:rounded-l-md [&_td:first-child]:whitespace-nowrap [&_td:last-child]:flex-1 [&_td:last-child]:pr-6 [&_td:last-child]:pl-4 [&_td:last-child]:py-3 [&_td:last-child]:text-sm [&_td:last-child]:font-medium [&_td:last-child]:text-black [&_td:last-child]:rounded-r-md [&_td:last-child]:text-right [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_li]:mb-1">
                {sanitizeAndParseHtml(tab.content)}
              </div>
            </div>
          </TabsContent>
        ))}

        {/* REVIEWS */}
        <TabsContent value="REVIEWS" className="pt-6 px-4">
          <ReviewList
            productId={productId}
            productData={productData}
            matchedVariation={matchedVariation}
          />
        </TabsContent>

        {/* Q&A */}
        <TabsContent value="Q&A" className="pt-6 px-4">
          <ProductQA productId={productId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
