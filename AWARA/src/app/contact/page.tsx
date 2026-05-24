import { PageShell } from "@/components/site-chrome";
import { ContactForm } from "@/components/contact-form";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-mist px-6 pb-24 pt-36 text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-coral">Contact</p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.05em] sm:text-7xl">
              Tell AWARA where your next feeling points.
            </h1>
            <div className="mt-8 grid gap-3 text-sm font-bold text-ink/65">
              <p className="flex items-center gap-3"><Mail size={18} className="text-coral" /> admin@awara.travel</p>
              <p className="flex items-center gap-3"><Phone size={18} className="text-coral" /> +91 8210477411</p>
              <p className="flex items-center gap-3"><MapPin size={18} className="text-coral" /> India, building for everywhere</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
