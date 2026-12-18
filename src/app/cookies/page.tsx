// © Kalash Gite. All rights reserved.
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookies Policy | TaskFlow",
  description: "Cookies Policy for TaskFlow, a task management app by Kalash Gite.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookies Policy"
      updated="December 18, 2026"
      intro="This Cookies Policy explains how TaskFlow uses cookies. TaskFlow is owned and operated by Kalash Gite."
      sections={[
        {
          heading: "1. What is a cookie?",
          body: (
            <p>A cookie is a small piece of data that a website stores in your browser. TaskFlow uses one cookie to remember that you are signed in.</p>
          ),
        },
        {
          heading: "2. Cookies used by TaskFlow",
          body: (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/15 text-white/80">
                    <th className="py-2 pr-4 font-bold">Name</th>
                    <th className="py-2 pr-4 font-bold">Type</th>
                    <th className="py-2 pr-4 font-bold">Purpose</th>
                    <th className="py-2 font-bold">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/10">
                    <td className="py-3 pr-4 font-mono text-amber-glow">taskflow_session</td>
                    <td className="py-3 pr-4">Strictly necessary</td>
                    <td className="py-3 pr-4">Stores a random session token so you stay signed in. It is HttpOnly and SameSite=Lax, and it is marked Secure when the app runs over HTTPS.</td>
                    <td className="py-3">14 days, or until you log out</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
        },
        {
          heading: "3. No tracking cookies",
          body: (
            <p>TaskFlow does not use advertising, analytics or third-party tracking cookies. No data is collected for marketing.</p>
          ),
        },
        {
          heading: "4. Managing cookies",
          body: (
            <p>You can block or delete cookies in your browser settings. If you block the TaskFlow session cookie, you will not be able to sign in or use the dashboard.</p>
          ),
        },
        {
          heading: "5. Changes to this policy",
          body: (
            <p>This policy may be updated from time to time. The updated policy will be shown on this page with a new date.</p>
          ),
        },
        {
          heading: "6. Contact",
          body: (
            <p>
              Questions about cookies? Contact Kalash Gite at{" "}
              <a className="font-semibold text-amber-glow hover:underline" href="mailto:kalashgite220@gmail.com">
                kalashgite220@gmail.com
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
