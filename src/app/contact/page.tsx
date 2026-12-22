import type { Metadata } from "next";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ContactForm } from "@/components/ui/ContactForm";
import { SideMenu } from "@/components/ui/SideMenu";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to Emma in Eden.",
  openGraph: {
    title: "Contact | Emma in Eden",
    description: "Send a message to Emma in Eden.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1680px] overflow-x-clip px-6 pb-12 pt-6 md:px-[3.5vw] md:pb-16 md:pt-10">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <div className="mb-6 md:hidden">
            <BrandLogo />
          </div>

          <h1
            className="heading-display text-pomegranate"
            style={{
              fontSize: "clamp(64px, 11vw, 148px)",
            }}
          >
            Contact
          </h1>

          <p className="mt-5 max-w-[460px] md:ml-1 md:mt-6">
            Send a note here and it will go straight to my inbox.
          </p>

          <div className="mt-8 md:ml-1 md:mt-10">
            <ContactForm />
          </div>
        </div>

        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-2">
          <div className="mb-[124px]">
            <BrandLogo />
          </div>
          <SideMenu active="contact" variant="desktop" />
        </aside>
      </div>

      <SideMenu active="contact" variant="mobile" />
    </main>
  );
}
