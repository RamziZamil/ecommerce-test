import React from "react";
import {
  LegalPageShell,
  LegalSection,
  LegalSubheading,
  LegalList,
  LegalContactBox,
} from "../Components/LegalPageLayout";
import { SITE } from "../config/site";

const PrivacyPolicy = () => {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <LegalPageShell
      label={`${SITE.name} · Privacy`}
      title="Privacy policy"
      subtitle="How we handle your information when you shop, create an account, or write to the boutique — kept simple and respectful of your privacy."
      lastUpdated={lastUpdated}
    >
      <LegalSection title="Introduction" index={1}>
        <p>
          {SITE.name} respects your privacy. This policy explains what we
          collect, why we collect it, and how we protect it when you use our
          website and services.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect" index={2}>
        <LegalSubheading>What you give us</LegalSubheading>
        <p>We may collect information when you:</p>
        <LegalList
          items={[
            "Create an account",
            "Place an order",
            "Contact us through the site",
            "Subscribe to updates (if offered)",
          ]}
        />
        <p className="pt-2">
          This may include your name, email, phone number, delivery address, and
          order history.
        </p>
        <LegalSubheading>Automatic data</LegalSubheading>
        <p>
          Like most websites, we receive technical data such as browser type, IP
          address, and pages visited. This helps us keep the site secure and
          improve how it works.
        </p>
      </LegalSection>

      <LegalSection title="How we use your information" index={3}>
        <p>We use your data to:</p>
        <LegalList
          items={[
            "Process and deliver your orders",
            "Manage your account and support requests",
            "Send service messages about your order (not spam)",
            "Improve our products and website",
            "Prevent fraud and meet legal obligations",
          ]}
        />
      </LegalSection>

      <LegalSection title="Data security" index={4}>
        <p>
          We use reasonable technical and organisational measures to protect your
          information. No online system is perfectly secure; please use a strong
          password and keep your login details private.
        </p>
      </LegalSection>

      <LegalSection title="Your rights" index={5}>
        <p>You may have the right to:</p>
        <LegalList
          items={[
            "Access the personal data we hold about you",
            "Correct inaccurate information",
            "Request deletion where the law allows",
            "Withdraw consent for optional marketing",
          ]}
        />
        <p className="pt-2">
          To exercise these rights, email us at{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-brand border-b border-brand/30 hover:text-brand-dark"
          >
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Cookies" index={6}>
        <p>
          We use cookies and similar tools to remember your session and
          preferences. You can disable cookies in your browser, though some
          features may not work as intended.
        </p>
      </LegalSection>

      <LegalSection title="Third parties" index={7}>
        <p>
          Our site may link to other services (for example social networks). We
          are not responsible for their privacy practices — please read their
          policies separately.
        </p>
      </LegalSection>

      <LegalSection title="Updates to this policy" index={8}>
        <p>
          We may revise this policy occasionally. The date at the top of this
          page shows when it was last updated. Continued use of the site after
          changes means you accept the revised policy.
        </p>
      </LegalSection>

      <LegalContactBox />
    </LegalPageShell>
  );
};

export default PrivacyPolicy;
