import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What services does Pixel Bloom offer?",
    answer: "We offer a comprehensive suite of services including high-end video production, commercial photography, brand strategy, digital marketing, social media management, web design and development, and creative campaign planning. We blend creative production with data-driven marketing strategies."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A simple video production might take 2-4 weeks, while a full brand campaign with multiple deliverables could take 2-3 months. We'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do you work with businesses of all sizes?",
    answer: "Yes! We work with startups, growing businesses, and established brands. Our approach is tailored to each client's specific needs, goals, and budget. Whether you're launching a new product or refreshing an existing brand, we can help."
  },
  {
    question: "What is your pricing structure?",
    answer: "Our pricing is project-based and depends on scope, deliverables, and timeline. We offer transparent quotes after understanding your needs. Contact us for a free consultation and custom proposal tailored to your budget and objectives."
  },
  {
    question: "Can I book your production studio?",
    answer: "Absolutely! Our state-of-the-art Creative Hub is available for booking. It includes professional lighting, camera equipment, and flexible set design. Visit our Production Hub page to explore available packages and reserve your session."
  },
  {
    question: "What makes Pixel Bloom different from other agencies?",
    answer: "We uniquely combine high-end creative production with strategic marketing expertise. We don't just create beautiful content—we ensure it works for your business goals. Our data-driven approach means every creative decision is backed by strategy and measurable results."
  },
  {
    question: "Do you offer ongoing marketing support?",
    answer: "Yes! We offer monthly retainer packages for ongoing marketing support, including social media management, content creation, paid advertising, and performance analytics. This ensures your brand maintains consistent momentum and growth."
  },
  {
    question: "How do I get started?",
    answer: "Simply reach out through our contact form, book a consultation, or take our Brand Growth Quiz to identify your needs. We'll schedule a discovery call to discuss your goals, and then provide a tailored proposal outlining our recommended approach."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about working with Pixel Bloom
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-gray-200 rounded-lg px-6 bg-[#FAFAFA] hover:bg-white transition-colors"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-[#9B87B5] py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
