import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export function FAQ() {
  const faqs = [
    {
      q: "Is Moya Lite purified?",
      a: "Yes! Every drop of Moya Lite goes through a rigorous 7-stage purification process including RO, UV, and Ozonation to ensure absolute purity and safety."
    },
    {
      q: "Do you provide bulk orders?",
      a: "Absolutely. We specialize in bulk deliveries for corporate offices, events, weddings, and parties. Contact us for special bulk pricing."
    },
    {
      q: "What is the shelf life of the water?",
      a: "Our sealed bottles have a shelf life of 6 months when stored in a cool, dry place away from direct sunlight."
    },
    {
      q: "Is the plastic bottle recyclable?",
      a: "Yes, we use 100% recyclable PET bottles. We encourage all our customers to recycle responsibly after use."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about our water.</p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem value={`item-${i}`} className="border rounded-xl px-4 hover:bg-muted/30 transition-colors ripple-bg">
                <AccordionTrigger className="text-left font-semibold text-lg py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
