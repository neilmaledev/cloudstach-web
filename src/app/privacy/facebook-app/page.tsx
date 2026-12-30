import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Facebook App Privacy Policy",
  description:
    "What information the app that schedules posts on the CloudStach Facebook page uses, and how to have it deleted.",
};

export default function FacebookAppPrivacyPage() {
  const contact = (
    <>
      <Link href="/contact">our contact form</Link>
      {site.email && (
        <>
          {" "}
          or <a href={`mailto:${site.email}`}>{site.email}</a>
        </>
      )}
    </>
  );

  return (
    <LegalPage title="Facebook App Privacy Policy" updated="December 30, 2026">
      <p>
        CloudStach uses a private app to write and schedule posts on its own Facebook page. This
        policy explains what information that app handles. Only the people who manage our page use
        it. The public cannot sign up for it or log in to it. We follow the Philippine Data Privacy
        Act of 2012 (Republic Act No. 10173).
      </p>
      <p>
        Our website has its own <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>What the app uses</h2>
      <ul>
        <li>
          <strong>Our page:</strong> its name and ID, and an access token that lets the app post to
          it.
        </li>
        <li>
          <strong>The page manager’s permission:</strong> during setup, a page manager logs in
          through Facebook. The app receives a temporary access token and the list of pages that
          person manages, so it can find ours. It does not save either one, and it never receives
          their Facebook password.
        </li>
        <li>
          <strong>Our scheduled posts:</strong> their IDs and posting times, so the app does not post
          twice.
        </li>
      </ul>

      <h2>What the app does not collect</h2>
      <p>
        The app does not read or store the profiles, comments, reactions or messages of people who
        follow or visit our page. One permission we give it could allow it to read what visitors
        post on the page, but the app does not do so. It has no advertising or visitor tracking.
      </p>
      <p>
        If you comment on our page or message it, Facebook handles that information under{" "}
        <a href="https://www.facebook.com/privacy/policy/">Meta’s Privacy Policy</a>, and the people
        who manage our page can see it.
      </p>

      <h2>Why we use it</h2>
      <p>
        We use this information only to schedule, check, replace and cancel posts on our own page. We
        do not sell it or use it for advertising.
      </p>

      <h2>Who else receives information</h2>
      <ul>
        <li>Meta receives the posts and images that the app schedules.</li>
        <li>
          Anthropic provides Claude, the AI that helps write and check posts. It receives our post
          topics and drafts. The app does not send it access tokens or information from Facebook
          about any person.
        </li>
      </ul>
      <p>
        These companies may process information outside the Philippines. We may also disclose
        information when the law requires it.
      </p>

      <h2>Where it is kept and for how long</h2>
      <p>
        The app runs on a computer that CloudStach controls. The page’s access token is encrypted
        there, and is kept until we disconnect the app or replace the token. Records of our own
        posts, and the app’s activity log, stay on that computer until we delete them.
      </p>

      <h2>How to delete your data</h2>
      <p>
        If you think the app holds information about you, or one of our posts includes it, you can
        ask us to delete it:
      </p>
      <ul>
        <li>Go to {contact}.</li>
        <li>Write “Data deletion request” in your message.</li>
        <li>Describe the information, or include a link to the post.</li>
      </ul>
      <p>
        We will reply to the email address you give us and delete the information, unless the law
        requires us to keep it.
      </p>
      <p>
        If you manage our page, you can also end the app’s access by removing it under Business
        Integrations in your Facebook settings.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to know what information we hold about you, get a copy, correct it, object to
        its use, or have it blocked or removed. You may also file a complaint with the National
        Privacy Commission.
      </p>

      <h2>Contact</h2>
      <p>For privacy questions or requests, reach us through {contact}.</p>

      <h2>Changes</h2>
      <p>We will post any changes on this page and update the date at the top.</p>
    </LegalPage>
  );
}
