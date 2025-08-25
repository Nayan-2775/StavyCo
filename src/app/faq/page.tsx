import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "How do I book a property?",
    answer:
      "To book a property, simply navigate to the property's detail page, select your desired dates on the calendar, and click the 'Book Now' button. You'll be guided through the payment process.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancellation policies vary by property. You can find the specific cancellation policy for each property on its detail page under the 'Policies' section before you book.",
  },
  {
    question: "How does the AI Destination Suggestion work?",
    answer:
      "Our AI uses the information you provide about your travel preferences, past trips, and desired amenities to suggest destinations and properties that you might like. The more details you give, the better the recommendations!",
  },
  {
    question: "Can I contact the property host?",
    answer:
      "Yes, once your booking is confirmed, you will receive the host's contact information. You can then communicate with them directly for any specific questions about your stay.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Absolutely. We use industry-standard encryption and a secure payment gateway to protect all your personal and payment information.",
  },
  {
    question: "How are properties rated?",
    answer:
      "Properties are rated by guests who have completed a stay. The rating is an average of all reviews submitted by our community of travelers.",
  },
];

export default function FaqPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Find answers to common questions about booking and staying with StaySavvy.
            </p>
          </div>
          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
