"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        // Base: Size 5 (20px) and circular shape
        "aspect-square size-5 shrink-0 rounded-full outline-none transition-all",
        "focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
        
        // Unselected State: Light gray border
        "border border-neutral-300 bg-white",
        
        // Selected State: 
        // We use a thick inset ring (6px) to create the "thick border" 
        // This prevents the internal content from being squished.
        "data-[state=checked]:border-transparent data-[state=checked]:ring-[5.5px] data-[state=checked]:ring-black data-[state=checked]:ring-inset",
        
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center h-full w-full"
      >
        {/* This is the white "hole" in the center of the black circle */}
        <div className="size-1.5 rounded-full bg-white" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }