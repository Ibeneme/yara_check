import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LiveChat from "@/components/chat/LiveChat";
import {
  HelpCircle,
  MessageSquare,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  User,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const Support = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "medium",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [showChat, setShowChat] = useState(false);

  const startChat = () => {
    if (!userEmail.trim()) {
      toast.error("Please enter your email address to start chatting");
      return;
    }
    setShowChat(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success(
      "Support ticket submitted successfully! We'll get back to you soon."
    );
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      priority: "medium",
    });
    setIsSubmitting(false);
  };

  const faqs = [
    {
      question: "What is YaraCheck?",
      answer:
        "YaraCheck is a comprehensive platform designed to help people report and track missing persons, stolen devices, and stolen vehicles. Our system helps connect victims with their lost items and missing loved ones through a network of verified reports and community assistance around the world.",
    },
    {
      question: "How do I report a missing person or stolen item?",
      answer:
        "To report a missing person or stolen item, click on 'Submit Report' in the main navigation. You'll be guided through a simple form where you can provide details about the missing person or stolen item, including photos and relevant information. The more details you provide, the better chance of recovery.",
    },
    {
      question: "Is there a fee for reporting?",
      answer:
        "Missing persons aged 1-5 are reported free of charge. For all other report categories (older missing persons, stolen devices, vehicles, household items, personal belongings, hacked accounts, and business reputation reports), there is a small fee to help maintain our verification systems and cover operational costs.",
    },
    {
      question: "How can I verify if an item is stolen before purchasing?",
      answer:
        "Use our 'Verify an Item' feature to check if a device or vehicle has been reported as stolen. Simply enter the IMEI number for devices or chassis number for vehicles. This helps prevent the purchase of stolen goods and aids in recovery efforts.",
    },
    {
      question: "What information do I need to provide when reporting?",
      answer:
        "For missing persons: Name, age, physical description, last known location, and a recent photo. For stolen devices: Brand, model, color, IMEI number, and circumstances of theft. For stolen vehicles: Make, model, year, color, chassis number, and location of theft.",
    },
    {
      question: "How long do reports stay active?",
      answer:
        "Reports remain active until the person is found or the item is recovered. You can update the status of your report at any time through your account dashboard.",
    },
    {
      question: "Can I report anonymously?",
      answer:
        "While we encourage creating an account for better tracking and updates, you can submit reports with minimal personal information. However, having contact information helps us reach you with potential matches or updates.",
    },
    {
      question:
        "What should I do if I find information about a missing person or stolen item?",
      answer:
        "If you have information about a missing person or stolen item, use the contact information provided in the report to reach out directly to the reporter. You can also send anonymous messages through our platform if you prefer not to share your contact details.",
    },
  ];

  return (
    <div>
      <main className="app-page">
        <div className="mx-auto max-w-xl pb-8 pt-4 text-center">
          <h1 className="app-title">{t("support.title", "Support Center")}</h1>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {t(
              "support.subtitle",
              "We're here to help you with any questions or concerns about YaraCheck. Find answers to common questions or get in touch with our support team."
            )}
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Tabs defaultValue="faq" className="space-y-6">
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-[28px] sm:grid-cols-4 sm:rounded-full">
              <TabsTrigger
                value="faq"
                className="gap-2 px-2 py-3"
              >
                <HelpCircle className="h-4 w-4" />
                {t("support.faq", "FAQ")}
              </TabsTrigger>
              <TabsTrigger
                value="live-chat"
                className="gap-2 px-2 py-3"
              >
                <MessageCircle className="h-4 w-4" />
                {t("support.liveChat", "Live Chat")}
              </TabsTrigger>
              <TabsTrigger
                value="contact"
                className="gap-2 px-2 py-3"
              >
                <MessageSquare className="h-4 w-4" />
                {t("support.contactSupport", "Contact Support")}
              </TabsTrigger>
              <TabsTrigger
                value="info"
                className="gap-2 px-2 py-3"
              >
                <User className="h-4 w-4" />
                {t("support.contactInfo", "Contact Info")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="faq">
              <div className="bento-card overflow-hidden px-5 py-3 sm:px-7">
                <h2 className="sr-only">{t("support.frequentlyAskedQuestions", "Frequently Asked Questions")}</h2>

                <Accordion
                  type="single"
                  collapsible
                  className="w-full"
                >
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border-b border-border last:border-b-0"
                    >
                      <AccordionTrigger className="text-left gap-4 py-5 text-base font-bold hover:no-underline text-foreground">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4 leading-relaxed text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </TabsContent>

            <TabsContent value="live-chat">
              {!showChat ? (
                <div className="bento-card p-8 sm:p-12 text-center max-w-2xl mx-auto">
                  <div className="w-14 h-14 rounded-2xl tile-mint flex items-center justify-center mx-auto mb-6">
                    <MessageCircle className="h-7 w-7 text-ink" />
                  </div>
                  <h2 className="font-display font-semibold text-2xl mb-3">
                    Start Live Chat
                  </h2>
                  <p className="text-foreground/65 mb-8 leading-relaxed">
                    Chat with our support team in real-time. Please provide your
                    contact information to get started.
                  </p>

                  <div className="space-y-4 text-left mb-8">
                    <div>
                      <Label
                        htmlFor="chat-email"
                        className="text-xs font-semibold text-muted-foreground block mb-2"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="chat-email"
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className=""
                        required
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="chat-name"
                        className="text-xs font-semibold text-muted-foreground block mb-2"
                      >
                        Your Name (Optional)
                      </Label>
                      <Input
                        id="chat-name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Your full name"
                        className=""
                      />
                    </div>
                  </div>

                  <Button
                    onClick={startChat}
                    className="h-14 w-full text-base"
                  >
                    Start Live Chat
                  </Button>
                </div>
              ) : (
                <div className="bento-card overflow-hidden">
                  <LiveChat
                    userEmail={userEmail}
                    userName={userName || undefined}
                  />
                </div>
              )}
            </TabsContent>

            <TabsContent value="contact">
              <div className="bento-card p-8 sm:p-12 text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl tile-peach flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="h-7 w-7 text-ink" />
                </div>
                <h2 className="font-display font-semibold text-2xl mb-3">
                  Submit a Support Ticket
                </h2>
                <p className="text-foreground/65 mb-8 leading-relaxed">
                  Need help with something specific? Submit a detailed support
                  ticket and our team will get back to you promptly.
                </p>
                <Button
                  asChild
                  className="bg-primary hover:bg-primary text-primary-foreground rounded-xl px-8 py-6 font-semibold transition-colors"
                >
                  <Link to="/contact-support">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Support Ticket
                  </Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="info">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bento-card p-8 space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-border/70">
                    <div className="w-10 h-10 rounded-xl tile-sky flex items-center justify-center">
                      <Phone className="h-5 w-5 text-ink" />
                    </div>
                    <h3 className="font-display font-semibold text-xl">
                      Phone Support
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-[#DCE7FF] p-2.5 rounded-xl">
                        <Phone className="h-4 w-4 text-ink" />
                      </div>
                      <div>
                        <p className="font-medium">WhatsApp Support</p>
                        <p className="font-mono text-sm text-muted-foreground">
                          +447405672016 (WhatsApp)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="tile-mint p-2.5 rounded-xl">
                        <Clock className="h-4 w-4 text-ink" />
                      </div>
                      <div>
                        <p className="font-medium">Available 24/7</p>
                        <p className="text-sm text-muted-foreground">
                          Always here when you need us
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bento-card p-8 space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-border/70">
                    <div className="w-10 h-10 rounded-xl tile-peach flex items-center justify-center">
                      <Mail className="h-5 w-5 text-ink" />
                    </div>
                    <h3 className="font-display font-semibold text-xl">
                      Email &amp; Address
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="tile-sky p-2.5 rounded-xl">
                        <Mail className="h-4 w-4 text-ink" />
                      </div>
                      <div>
                        <p className="font-medium">General Inquiries</p>
                        <p className="font-mono text-sm text-muted-foreground">
                          support@yaracheck.com
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="tile-peach p-2.5 rounded-xl">
                        <AlertCircle className="h-4 w-4 text-accent-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Emergency Reports</p>
                        <p className="font-mono text-sm text-muted-foreground">
                          info@yaracheck.com
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="tile-mint p-2.5 rounded-xl mt-1">
                        <MapPin className="h-4 w-4 text-ink" />
                      </div>
                      <div>
                        <p className="font-medium">Headquarters</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          YaraCheck Global
                          <br />
                          Stoke Park Mews
                          <br />
                          St Michaels Road
                          <br />
                          Coventry CV2 4NU
                          <br />
                          United Kingdom
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bento-card p-8 mt-6">
                <h3 className="font-display font-semibold text-xl mb-6 text-center">
                  Response Times
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-6 tile-peach rounded-2xl">
                    <span className="text-xs font-semibold surface-ink px-2.5 py-1 rounded-full font-semibold inline-block mb-3">
                      High Priority
                    </span>
                    <p className="text-3xl font-display font-semibold  mb-1">
                      1-2 hours
                    </p>
                    <p className="text-xs text-ink/75">
                      Emergency situations
                    </p>
                  </div>
                  <div className="text-center p-6 tile-yellow rounded-2xl">
                    <span className="text-xs font-semibold surface-ink px-2.5 py-1 rounded-full font-semibold inline-block mb-3">
                      Medium Priority
                    </span>
                    <p className="text-3xl font-display font-semibold  mb-1">
                      4-8 hours
                    </p>
                    <p className="text-xs text-ink/75">
                      Technical issues
                    </p>
                  </div>
                  <div className="text-center p-6 tile-sky rounded-2xl">
                    <span className="text-xs font-semibold surface-ink px-2.5 py-1 rounded-full font-semibold inline-block mb-3">
                      Low Priority
                    </span>
                    <p className="text-3xl font-display font-semibold  mb-1">
                      24-48 hours
                    </p>
                    <p className="text-xs text-ink/75">
                      General inquiries
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>


    </div>
  );
};

export default Support;
