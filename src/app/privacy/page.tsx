// © Kalash Gite. All rights reserved.
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | TaskFlow",
  description: "Privacy Policy for TaskFlow, a task management app by Kalash Gite.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 18, 2026"
      intro="This Privacy Policy explains what information TaskFlow collects, why it is collected and how it is used. TaskFlow is owned and operated by Kalash Gite, who is responsible for your data."
      sections={[
        {
          heading: "1. Information I collect",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li><strong className="text-white/80">Account details:</strong> your name, email address and password. Passwords are stored only as a one-way scrypt hash, never as plain text.</li>
              <li><strong className="text-white/80">Task content:</strong> task titles, descriptions, categories, priorities, progress, status and deadlines that you create.</li>
              <li><strong className="text-white/80">Session data:</strong> a secure session cookie and a database record that keeps you signed in.</li>
            </ul>
          ),
        },
        {
          heading: "2. How the information is used",
          body: (
            <>
              <p>Your information is used only to run TaskFlow: to create your account, sign you in, show and update your tasks, and keep each user&apos;s tasks private to that user.</p>
              <p>I do not sell your data. I do not use it for advertising. I do not share it with third parties, except when the law requires it or when a hosting or database provider processes it solely to run the Service.</p>
            </>
          ),
        },
        {
          heading: "3. Storage and security",
          body: (
            <>
              <p>Data is stored in a PostgreSQL database. Passwords are hashed with scrypt. Session tokens are random and are stored in the database only as a SHA-256 hash. Every task request is limited to the signed-in user.</p>
              <p>Reasonable measures are used to protect your data, but no method of storage or transmission is fully secure.</p>
            </>
          ),
        },
        {
          heading: "4. Cookies",
          body: (
            <p>
              TaskFlow uses one strictly necessary cookie to keep you signed in. See the{" "}
              <a className="font-semibold text-amber-glow hover:underline" href="/cookies">Cookies Policy</a> for details.
            </p>
          ),
        },
        {
          heading: "5. Data retention and deletion",
          body: (
            <>
              <p>Your account and tasks are kept while your account is active. You can delete any task in the app. To delete your account and all related data, contact me by email.</p>
              <p>Session records expire after 14 days or when you log out.</p>
            </>
          ),
        },
        {
          heading: "6. Your rights",
          body: (
            <p>You can ask for a copy of your data, a correction, or the deletion of your account and tasks. Send your request to the email address below.</p>
          ),
        },
        {
          heading: "7. Changes to this policy",
          body: (
            <p>This policy may be updated from time to time. The updated policy will be shown on this page with a new date.</p>
          ),
        },
        {
          heading: "8. Contact",
          body: (
            <p>
              For any privacy request, contact Kalash Gite at{" "}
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
