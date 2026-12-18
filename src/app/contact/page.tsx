// © Kalash Gite. All rights reserved.
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Contact Us | TaskFlow",
  description: "Contact Kalash Gite, owner and developer of TaskFlow.",
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact Us"
      updated="December 18, 2026"
      intro="TaskFlow is owned, designed and developed by Kalash Gite. For questions, feedback, privacy requests or copyright matters, use the details below."
      sections={[
        {
          heading: "Owner and developer",
          body: (
            <div className="glass rounded-2xl p-5 text-sm">
              <p className="font-display text-lg font-extrabold text-white">Kalash Gite</p>
              <p className="mt-1 text-white/60">Computer Engineering Student · Full-Stack Developer</p>
              <p className="mt-3">
                <span className="text-white/45">Email: </span>
                <a className="font-semibold text-amber-glow hover:underline" href="mailto:kalashgite220@gmail.com">
                  kalashgite220@gmail.com
                </a>
              </p>
              <p className="mt-1">
                <span className="text-white/45">GitHub: </span>
                <a
                  className="font-semibold text-amber-glow hover:underline"
                  href="https://github.com/kalashgite-dev"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/kalashgite-dev
                </a>
              </p>
              <p className="mt-1">
                <span className="text-white/45">Location: </span>India
              </p>
            </div>
          ),
        },
        {
          heading: "What to include",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li>For account or privacy requests, write from the email linked to your TaskFlow account.</li>
              <li>For copyright or permission requests, state the part of the project you want to use.</li>
              <li>For bug reports, describe what you did and what went wrong.</li>
            </ul>
          ),
        },
        {
          heading: "Response time",
          body: <p>I usually reply within a few days.</p>,
        },
      ]}
    />
  );
}
