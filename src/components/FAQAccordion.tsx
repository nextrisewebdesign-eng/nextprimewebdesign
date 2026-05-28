import { useState } from 'react';
import { FAQItem } from '../data/websiteData';

interface FAQAccordionProps {
  faq: FAQItem;
}

export default function FAQAccordion({ faq }: FAQAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-bg-card border border-border-card rounded-xl overflow-hidden transition-colors duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center px-6 py-5 text-left font-heading font-semibold text-white hover:text-text-blue transition-colors focus:outline-none cursor-pointer group"
      >
        <span className="text-sm md:text-base tracking-wide">{faq.question}</span>
        <span 
          className={`ml-4 flex-shrink-0 w-8 h-8 rounded-full border border-border-card flex items-center justify-center transition-transform duration-300 group-hover:border-blue-primary/40 ${
            isOpen ? 'rotate-135 bg-blue-subtle text-white' : 'rotate-0 text-blue-primary'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path>
          </svg>
        </span>
      </button>

      <div
        className={`transition-all duration-350 ease-in-out overflow-hidden`}
        style={{
          maxHeight: isOpen ? '300px' : '0px',
          opacity: isOpen ? '1' : '0'
        }}
      >
        <div className="px-6 pb-6 text-text-secondary text-sm leading-relaxed border-t border-border-subtle/50 pt-4">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}
