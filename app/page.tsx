import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";

const SERVICES: NonNullable<EliasProps["books"]> = [
  {
    label: "Starting at ₹5,999",
    title: "Premium Websites",
    coverLines: ["Premium", "web-", "sites"],
    topics: ["Websites", "SEO", "WhatsApp"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
    chapter: "Service one",
    chapterTitle: "Open 24/7",
    text: "Your shop closes at night. Your website doesn't. A premium mobile-first website stays open 24/7, with one clear WhatsApp enquiry button and basic SEO so customers can find you — starting at ₹5,999, final price by features.",
  },
  {
    label: "By RAZY",
    title: "Apps That Ship",
    coverLines: ["Apps", "that", "ship"],
    topics: ["Android", "Flutter", "React"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
    chapter: "Service two",
    chapterTitle: "Built to grow",
    text: "From idea to a working app — clean screens, fast performance and a build your users can actually use every day, made in Ranchi and delivered remote worldwide.",
  },
  {
    label: "By RAZY",
    title: "UI UX Design",
    coverLines: ["UI", "UX", "design"],
    topics: ["UI/UX", "Figma", "Brand"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
    chapter: "Service three",
    chapterTitle: "Easy to say yes",
    text: "Design that makes the next step obvious: see it, tap it, chat. Premium editorial layouts with sharp type, real project visuals and no clutter.",
  },
  {
    label: "Free demo first",
    title: "See It Before You Pay",
    coverLines: ["See it", "before", "you pay"],
    topics: ["Demo", "Trust", "Launch"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
    chapter: "How it starts",
    chapterTitle: "DM BUILD",
    text: "Want a free demo for your business first? DM \"BUILD\" on Instagram @razyofficiall or visit razy.isroot.in — Ranchi based, remote worldwide.",
  },
];

export default function Page() {
  return (
    <Elias
      brand={{ name: "RAZY", href: "https://razy.isroot.in" }}
      navLinks={{
        left: [
          { label: "Home", href: "#top", active: true },
          { label: "About me", href: "https://razy.isroot.in" },
        ],
        right: [
          { label: "Services", href: "#books" },
          { label: "Work", href: "https://github.com/itsmerishisingh" },
        ],
      }}
      navCta={{ label: "DM BUILD", href: "https://www.instagram.com/razyofficiall" }}
      navStatus={{ label: "Ranchi, India", detail: "Remote worldwide" }}
      name={{ first: "Rishi", last: "Singh" }}
      intro={{
        roles: ["Full Stack Developer", "Product & Brand Designer", "Building RAZY"],
        headline: ["Websites, apps and", "UI/UX that help", "brands grow."],
        description:
          "I'm Rishi Singh from Ranchi, building RAZY — premium websites, apps and UI/UX design for businesses, starting at ₹5,999 (final price by features). Free demo first: DM \"BUILD\" @razyofficiall.",
      }}
      portrait={{ src: "/portrait.webp", width: 1008, height: 1285, alt: "Rishi Singh — RAZY" }}
      books={SERVICES}
      bookCard={{ href: "https://razy.isroot.in", open: "Open", close: "Close and show the next service", folio: "1" }}
      letter={{
        eyebrow: "A letter to tomorrow",
        greeting: "Dear tomorrow,",
        stamp: "Seal & send",
        postmark: "RAZY",
        seal: "R",
        sealing: "Sealed for tomorrow",
        messages: [
          "I will build one thing today that my future self will thank me for.",
          "I will keep learning — AI apps first, then ML, one hour every day.",
          "I will make RAZY a brand businesses trust, one honest project at a time.",
          "I will study first, work with focus, and ship what I promised.",
        ],
        counter: "Letter",
      }}
      socialLinks={[
        { label: "Instagram", href: "https://www.instagram.com/razyofficiall" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rishi-singh-ray" },
        { label: "GitHub", href: "https://github.com/itsmerishisingh" },
      ]}
    />
  );
}
