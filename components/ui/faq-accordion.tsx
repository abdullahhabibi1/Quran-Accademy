import { ChevronDownIcon } from "@/components/ui/icons";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <details key={item.question} className="faq-card group">
          <summary className="faq-summary">
            <span>{item.question}</span>
            <span className="faq-icon-wrap">
              <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <p className="faq-answer">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
