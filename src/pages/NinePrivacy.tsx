import { useEffect } from "react";
import { Link } from "react-router-dom";
import LegalLayout from "@/components/LegalLayout";

// Public store-listing privacy URL: looplab.gg/nine/privacy (the app's paywall links here).
// Text is published verbatim; edit wording only with sign-off.
// Pending review before production: legal review of the whole notice, and the server host
// (named generically until the Nine server is deployed).
const APP_NAME = "Nine";

export default function NinePrivacy() {
  useEffect(() => {
    const previous = document.title;
    document.title = `${APP_NAME} Privacy Notice`;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <LegalLayout
      eyebrow="legal"
      title={`${APP_NAME} Privacy Notice`}
      lastUpdated="December 2, 2026"
    >
      <p>
        {APP_NAME} is a pregnancy companion app for adults: Pip, a virtual
        companion who lives in your baby’s room, helps you follow your
        pregnancy week by week, keep your appointments, nest list, expenses and
        memories in one place, and chat about how you feel. It is provided by
        Looplab Studio (“Looplab”, “we”, “us”). This notice applies to the{" "}
        {APP_NAME} mobile app. Our{" "}
        <Link to="/privacy" className="underline hover:no-underline text-ink">
          website
        </Link>{" "}
        has a separate privacy notice.
      </p>

      <Section title="At a glance">
        <ul className="list-disc pl-6 space-y-2">
          <li>No account or sign-in is required.</li>
          <li>
            Your pregnancy dates, journal, appointments, nest list, expenses,
            memory-book photos and Pip’s memories are stored on your device.
          </li>
          <li>
            When you chat with Pip or talk to Pip, that content goes to our
            server and to AI model providers to produce the answer. Our server
            does not keep your messages or recordings.
          </li>
          <li>
            If you choose to share your pregnancy with your partner or family,
            the information you share is stored on our server so it can reach
            their phones. You can stop sharing at any time.
          </li>
          <li>
            We do not sell your information, and we never use your pregnancy or
            health information for advertising. {APP_NAME} does not show ads.
          </li>
          <li>
            We use Google Analytics for Firebase to understand how the app is
            used, without your chats, entries, photos or health information.
            You can turn it off in Analytics and ad measurement.
          </li>
          <li>
            Subscriptions are purchased through Google Play or the App Store and
            managed with RevenueCat. We never receive your payment card details.
          </li>
          <li>
            Pip is an AI, not a health professional. {APP_NAME} does not
            diagnose, does not book appointments and does not contact your
            doctor.
          </li>
        </ul>
      </Section>

      <Section title="Information on your device">
        <p>
          {APP_NAME} stores on your device the profile you set up (such as your
          name, your due date or the date of your last period, and your
          preferences), your progress through the weeks, your journal entries,
          appointments, nest list, expenses and budget, the photos and notes in
          your memory book, reminder settings and, when memory is on, the facts
          you confirm to Pip and short summaries of past conversations.
        </p>
        <p>
          Information you do not share stays on your device. We do not operate
          a cloud backup of it, and we cannot retrieve it from your device.
        </p>
      </Section>

      <Section title="Our companion service">
        <p>
          To provide conversations, usage limits, sharing and subscriptions,
          the app registers with our server using a randomly generated device
          identifier. Our server keeps that identifier, your plan and
          subscription status, usage counters (such as the number of messages)
          and the cost of the AI requests. To prevent abuse, it counts
          registrations per network using a one-way pseudonym of the IP address
          instead of the address itself. Technical logs record events such as
          errors and usage without the content of your messages and with a
          pseudonymous device identifier. The server is hosted by a cloud
          hosting provider.
        </p>
      </Section>

      <Section title="Conversations with Pip and voice">
        <p>
          When you send Pip a message, the app sends it together with the
          recent conversation and the context Pip needs to answer, such as your
          pregnancy week, the time of day and, when memory is on, the memories
          that are relevant. When you hold the microphone button, the recording
          is sent to be transcribed into text, and Pip answers in writing.
        </p>
        <p>
          These requests are processed through OpenRouter by AI model
          providers. We configure them to use only providers that do not use
          the content to train their models, and to transcribe voice only with
          providers that do not retain the audio. Our server uses the content
          only to produce the answer and does not store your messages or
          recordings afterwards; it keeps only counts and costs.
        </p>
        <p>
          {APP_NAME} is not a medical service. Pregnancy information in the app
          is general guidance and does not replace your doctor, midwife or
          other health professional. Dates and alerts in the app come from
          fixed rules, not from the AI. If something worries you, contact your
          health professional or local emergency services. Please avoid sharing
          sensitive information in chat that you do not want processed this
          way.
        </p>
      </Section>

      <Section title="Sharing with your partner and family">
        <p>
          Sharing is optional and starts only when you create an invitation and
          someone joins with its code. While you share, our server stores the
          names members choose to show, their role (partner or family), your
          due date, your progress steps, appointments, nest list, expenses and
          budget, so they can reach everyone’s phones. Photos and notes from the
          memory book are shared only with your partner, never with family
          members, and the photo files are stored on our server while they are
          shared.
        </p>
        <p>
          Your journal, your conversations with Pip and Pip’s memories are never
          shared and never leave your device for this purpose. When you leave
          the shared space, you stop receiving updates; when the last member
          leaves, the shared space and its information are deleted from our
          server. If you have {APP_NAME} Plus, your partner can use your plan
          while you share; the partner sees that the plan is shared, not your
          payment details.
        </p>
      </Section>

      <Section title="Camera, photos, microphone and notifications">
        <p>
          The app asks for camera access the first time you take a photo for
          your memory book and opens your photo gallery only when you choose a
          picture from it. It asks for microphone access the first time you
          hold the microphone button and only records while you hold it.
          Reminders are scheduled on your device as local notifications, and
          you can turn them off in the app or in your device’s settings.
        </p>
      </Section>

      <Section title="Subscriptions">
        <p>
          {APP_NAME} Plus is purchased through Google Play or the App Store,
          which process the payment under their own terms and privacy
          practices; we do not receive your payment card details. We use
          RevenueCat to verify purchases and keep subscription status up to
          date. RevenueCat receives purchase and subscription information from
          the store together with the app’s random device identifier, and our
          server receives your subscription status. See the{" "}
          <ExternalLink href="https://www.revenuecat.com/privacy">
            RevenueCat Privacy Policy
          </ExternalLink>
          . You can manage or cancel your subscription in Google Play or in
          your Apple ID settings.
        </p>
      </Section>

      <Section title="Usage analytics with Google (Firebase)">
        <p>
          The Android app includes Google Analytics for Firebase. We use it to
          understand how {APP_NAME} is used and to improve it: sessions and how
          long the app is used, how many people come back, which screens are
          opened, and milestones such as finishing the first-day guide, saving
          an appointment, adding a journal entry, a photo or an expense,
          sending a message to Pip (only whether it was text or voice), sharing
          with your household, seeing the {APP_NAME} Plus offer and
          subscribing. These events do not include what you write or say, your
          dates, symptoms, feelings, appointment details, photos, memories or
          other pregnancy or health information.
        </p>
        <p>
          Firebase uses an app-instance identifier and receives device and app
          information such as the device model, operating system, app version,
          language and an approximate location derived from the IP address. We
          configure it not to collect the advertising identifier and not to use
          this information for ad personalization. See{" "}
          <ExternalLink href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </ExternalLink>
          . Analytics is on by default; turning off Pip’s screen → You and your
          data → Analytics and ad measurement stops collection from then on.
          The iOS version does not include Firebase at this time.
        </p>
      </Section>

      <Section title="Health information">
        <p>
          Information about your pregnancy is sensitive. We use it only to
          provide the features you use in {APP_NAME}. We do not sell it, we do
          not share it with advertisers or data brokers, and we do not use it
          for advertising or to build advertising profiles.
        </p>
      </Section>

      <Section title="Age">
        <p>
          {APP_NAME} is intended for adults aged 18 and older and is not
          directed at children. If you believe a minor has sent personal
          information to us, contact <SupportEmail /> and we will delete it
          where appropriate.
        </p>
      </Section>

      <Section title="Support">
        <p>
          If you email <SupportEmail />, we receive your email address, message
          and any attachments you choose to send. We use them to answer your
          request and resolve support issues. Our email provider processes
          correspondence to deliver this service. We may also disclose
          information when required by law.
        </p>
      </Section>

      <Section title="Retention, deletion and privacy requests">
        <p>
          Information on your device remains until you delete it. You can
          delete individual memories from Pip’s screen, turn memory off, or
          erase everything from Pip’s screen → You and your data → Delete my
          data. Uninstalling
          normally removes local data, but device backups may retain or restore
          it.
        </p>
        <p>
          We keep the device record, subscription status and usage counters on
          our server while you use the app, and shared information while you
          share it. Contact <SupportEmail /> to request access to or deletion
          of information we hold, or to exercise privacy rights available where
          you live. Because there are no accounts, we may need details such as
          your subscription receipt to locate your record. We respond within
          applicable legal time limits. Google, RevenueCat and the app stores
          handle the data they receive under their own retention practices.
        </p>
      </Section>

      <Section title="International processing and security">
        <p>
          Looplab Studio operates from Panama City, Panama. Information may be
          processed in Panama, the United States and other countries where our
          service providers (our hosting provider, OpenRouter and AI model
          providers, RevenueCat and Google) operate. Connections to our server are
          encrypted. Protect access to your device and its backups; no storage
          or communication method is completely secure.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If our data practices change, we will update this notice and its
          date, provide additional notice where required, and obtain consent
          where required before introducing new practices.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Looplab Studio
          <br />
          Panama City, Panama
          <br />
          <SupportEmail />
        </p>
      </Section>
    </LegalLayout>
  );
}

function SupportEmail() {
  return (
    <a
      href="mailto:hello@looplab.gg"
      className="underline hover:no-underline text-ink"
    >
      hello@looplab.gg
    </a>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline hover:no-underline text-ink"
    >
      {children}
    </a>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="pt-2">
      <h2 className="text-ink text-xl md:text-2xl font-semibold tracking-tight mb-3">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
