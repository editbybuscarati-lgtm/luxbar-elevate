import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq({ items, id }: { items: { q: string; a: string }[]; id?: string }) {
  return (
    <Accordion type="single" collapsible className="w-full border-t border-border">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`${id ?? "faq"}-${i}`} className="border-b border-border">
          <AccordionTrigger className="py-5 text-left font-display text-base hover:no-underline sm:text-lg">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}