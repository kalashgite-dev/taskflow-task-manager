// © Kalash Gite. All rights reserved.
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | TaskFlow",
  description: "Terms of Service for TaskFlow, a task management app by Kalash Gite.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 18, 2026"
      intro='Welcome to TaskFlow ("TaskFlow", "the Service", "I", "me", "my"). TaskFlow is designed, developed and operated by Kalash Gite. By creating an account or using the Service, you agree to these Terms of Service. If you do not agree, please do not use TaskFlow.'
      sections={[
        {
          heading: "1. Your account",
          body: (
            <>
              <p>You must give accurate information when you create an account. Keep your password private. You are responsible for all activity under your account.</p>
              <p>You must be old enough to use the Service under the laws of your country. Do not share your account with others.</p>
            </>
          ),
        },
        {
          heading: "2. Acceptable use",
          body: (
            <>
              <p>Use TaskFlow only for lawful personal or professional task management. You agree not to:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Break any law or the rights of other people.</li>
                <li>Try to access another user&apos;s account or data.</li>
                <li>Attack, overload, scan or disrupt the Service or its servers.</li>
                <li>Copy, resell, rent or redistribute the Service without written permission.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "3. Your content",
          body: (
            <>
              <p>You keep ownership of the tasks and other content you create in TaskFlow. You give Kalash Gite permission to store and process that content only as needed to run the Service for you.</p>
              <p>You are responsible for the content you add. Do not upload content that is illegal or that violates the rights of others.</p>
            </>
          ),
        },
        {
          heading: "4. Intellectual property",
          body: (
            <>
              <p>TaskFlow, including its name, design, interface, source code and documentation, is the property of Kalash Gite. All rights are reserved.</p>
              <p>No part of TaskFlow may be copied, modified, distributed, sublicensed or used to create derivative works without the prior written permission of Kalash Gite. Viewing the source to evaluate the author&apos;s work is permitted.</p>
            </>
          ),
        },
        {
          heading: "5. Availability and termination",
          body: (
            <>
              <p>TaskFlow is provided as is and as available. I may change, pause or stop the Service, or suspend an account that breaks these terms, at any time and without notice.</p>
              <p>You can stop using the Service at any time. You can delete tasks in the app, and you can ask me to delete your account.</p>
            </>
          ),
        },
        {
          heading: "6. Disclaimer and limitation of liability",
          body: (
            <>
              <p>The Service is provided without warranties of any kind, express or implied. I do not promise that the Service will be error-free, secure or always available, or that data will never be lost.</p>
              <p>To the maximum extent permitted by law, Kalash Gite is not liable for any direct, indirect, incidental or consequential loss that comes from the use of, or the inability to use, TaskFlow.</p>
            </>
          ),
        },
        {
          heading: "7. Changes to these terms",
          body: (
            <p>I may update these terms from time to time. The updated terms will be shown on this page with a new date. If you keep using TaskFlow after a change, you accept the updated terms.</p>
          ),
        },
        {
          heading: "8. Contact",
          body: (
            <p>
              Questions about these terms? Contact Kalash Gite at{" "}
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
