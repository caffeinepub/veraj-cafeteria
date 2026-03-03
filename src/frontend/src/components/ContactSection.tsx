import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useQueries";
import { CheckCircle, Clock, Loader2, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactSection() {
  const submit = useSubmitContact();
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submit.mutateAsync(form);
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch soon 🙌");
      setForm({ name: "", contact: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[oklch(0.11_0_0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
            Reach Out
          </span>
          <h2 className="section-heading-center font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
            Contact & Location
          </h2>
          <p className="text-foreground/60 font-body text-base max-w-xl mx-auto">
            Visit us, call us, or drop a message — we'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-[oklch(0.2_0_0)] h-64 sm:h-80 bg-[oklch(0.13_0_0)]">
              <iframe
                title="Veraj Cafeteria Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.2!2d74.658!3d29.438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3912e6e700000001%3A0x1!2sEllenabad%2C+Haryana+125102!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-ocid="contact.map_marker"
              />
            </div>

            {/* Info cards */}
            <div className="grid gap-4">
              <div className="flex items-start gap-4 p-4 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl">
                <div className="w-10 h-10 bg-primary/15 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-0.5">
                    Address
                  </p>
                  <p className="text-xs text-foreground/60 font-body leading-relaxed">
                    Sirsa - Ellenabad Rd, Opp. Reliance Smart Point,
                    <br />
                    Near Auto Market, Ellenabad, Haryana 125102
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl">
                  <div className="w-9 h-9 bg-accent/15 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-foreground mb-0.5">
                      Phone
                    </p>
                    <a
                      href="tel:09151557999"
                      className="text-xs text-accent hover:underline font-body"
                    >
                      09151557999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl">
                  <div className="w-9 h-9 bg-secondary/15 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-foreground mb-0.5">
                      Hours
                    </p>
                    <p className="text-xs text-foreground/60 font-body">
                      Open now
                      <br />
                      Closes 9:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-2xl p-7">
              <h3 className="font-display font-bold text-xl text-foreground mb-6">
                Send Us a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-3 text-center"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle size={48} className="text-green-400" />
                  <p className="font-display font-bold text-lg text-foreground">
                    Message Sent!
                  </p>
                  <p className="text-sm text-foreground/60 font-body">
                    We'll get back to you shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 border-[oklch(0.25_0_0)] text-foreground/70 hover:text-foreground font-display"
                  >
                    Send Another
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label
                      htmlFor="contact-name"
                      className="text-sm font-display text-foreground/80 mb-1.5 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.input"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="bg-[oklch(0.17_0_0)] border-[oklch(0.25_0_0)] text-foreground placeholder:text-foreground/30 focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="contact-phone"
                      className="text-sm font-display text-foreground/80 mb-1.5 block"
                    >
                      Phone / Email
                    </Label>
                    <Input
                      id="contact-phone"
                      data-ocid="contact.input"
                      value={form.contact}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, contact: e.target.value }))
                      }
                      placeholder="Phone number or email"
                      className="bg-[oklch(0.17_0_0)] border-[oklch(0.25_0_0)] text-foreground placeholder:text-foreground/30 focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="contact-message"
                      className="text-sm font-display text-foreground/80 mb-1.5 block"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.textarea"
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="How can we help you?"
                      rows={5}
                      className="bg-[oklch(0.17_0_0)] border-[oklch(0.25_0_0)] text-foreground placeholder:text-foreground/30 focus:border-primary resize-none"
                      required
                    />
                  </div>
                  <Button
                    data-ocid="contact.submit_button"
                    type="submit"
                    disabled={submit.isPending}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-display font-bold btn-glow"
                  >
                    {submit.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={15} className="mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
