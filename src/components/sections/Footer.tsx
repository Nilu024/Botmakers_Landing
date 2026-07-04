import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { SVGProps } from "react";

const quickLinks = [
  "The Arena",
  "Episodes",
  "National Rankings",
  "Programs",
  "Rulebooks",
];
const moreLinks = [
  "Join the Team",
  "Sponsorships",
  "Help Center",
  "Contact Us",
  "Legal",
];

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      {...props}
    >
      <path
        d="M22 12s0-3.4-.43-5a2.78 2.78 0 0 0-1.94-2C17.9 4.5 12 4.5 12 4.5s-5.9 0-7.63.5a2.78 2.78 0 0 0-1.94 2C2 8.6 2 12 2 12s0 3.4.43 5a2.78 2.78 0 0 0 1.94 2c1.73.5 7.63.5 7.63.5s5.9 0 7.63-.5a2.78 2.78 0 0 0 1.94-2c.43-1.6.43-5 .43-5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m10 9.5 5 2.5-5 2.5v-5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      {...props}
    >
      <path
        d="M15 8h2V4h-2a4 4 0 0 0-4 4v2H9v4h2v6h4v-6h2.5l.5-4H15V8Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      {...props}
    >
      <path
        d="M4 4l16 16M20 4 4 20"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0"
      />
      <path
        d="M21 5.3a8 8 0 0 1-2.3.6 4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.5 1 4 4 0 0 0-6.9 3.6A11.3 11.3 0 0 1 3 4.6a4 4 0 0 0 1.2 5.3A3.9 3.9 0 0 1 2.4 9.4v.05a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.07 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 17.6a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6.1 11.3-11.3v-.5A8 8 0 0 0 21 5.3Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socials = [
  { icon: YoutubeIcon, label: "YouTube" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: FacebookIcon, label: "Facebook" },
  { icon: TwitterIcon, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-12 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-brand-blue to-brand-red text-white">
              <Bot size={20} strokeWidth={2.5} />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-wide">
              <span className="text-white">BOT</span>
              <span className="text-brand-red">LEAGUE</span>
            </span>
          </div>
        </Reveal>

        <div className="grid gap-12 sm:grid-cols-3">
          <Reveal delay={0.05}>
            <h4 className="font-heading text-md font-bold uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-white/60 transition-colors hover:text-brand-red"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="p-4">
              <ul className="flex flex-col gap-3">
                {moreLinks.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/60 transition-colors hover:text-brand-red"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h4 className="font-heading text-md font-bold uppercase tracking-widest">
              Social Media
            </h4>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="flex h-10 w-10 items-center justify-center text-white/70 transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <s.icon width={50} height={50} />
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 pt-8 text-center text-xs text-white/30">
          © {new Date().getFullYear()} BotLeague. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
