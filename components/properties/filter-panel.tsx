"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function FilterPanel({
  variant = "default",
  className,
}: {
  variant?: "default" | "sheet"
  className?: string
}) {
  const wrapper =
    variant === "sheet"
      ? "space-y-4 rounded-none border-0 bg-transparent p-0"
      : "sticky top-[72px] h-fit space-y-4 rounded-lg border bg-white p-4"

  return (
    <aside className={cn(wrapper, className)}>
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="location">
          <AccordionTrigger>Location</AccordionTrigger>
          <AccordionContent className="space-y-2">
            <Input placeholder="District" />
            <Input placeholder="Taluka" />
            <Input placeholder="City/Village" />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="pricing">
          <AccordionTrigger>Price & Size</AccordionTrigger>
          <AccordionContent className="grid grid-cols-2 gap-2">
            <Input placeholder="Min ₹" type="number" />
            <Input placeholder="Max ₹" type="number" />
            <Input placeholder="Min Size" type="number" />
            <Input placeholder="Max Size" type="number" />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="attrs">
          <AccordionTrigger>Attributes</AccordionTrigger>
          <AccordionContent className="space-y-2">
            <LabelCheck label="NA (Non-Agri)" />
            <LabelCheck label="RERA Approved" />
            <LabelCheck label="Corner Plot" />
            <LabelCheck label="Title Clear" />
            <LabelCheck label="Water" />
            <LabelCheck label="Electricity" />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div className="flex gap-2">
        <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">Apply</Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          Clear
        </Button>
      </div>
    </aside>
  )
}

function LabelCheck({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox id={label} /> <span>{label}</span>
    </label>
  )
}
