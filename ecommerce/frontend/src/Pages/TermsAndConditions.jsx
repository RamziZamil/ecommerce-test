import React from "react";
import {
  LegalPageShell,
  LegalSection,
  LegalSubheading,
  LegalList,
  LegalContactBox,
} from "../Components/LegalPageLayout";
import { SITE } from "../config/site";

const TermsAndConditions = () => {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <LegalPageShell
      label={`${SITE.name} · Legal`}
      title="Terms & conditions"
      subtitle="The rules for shopping with us online — written clearly so you know what to expect when you browse, order, and receive pieces from the house."
      lastUpdated={lastUpdated}
    >
      <LegalSection title="Agreement to terms" index={1}>
        <p>
          By using the {SITE.name} website, you agree to these terms. If you do
          not agree, please do not use our site or place orders through it.
        </p>
      </LegalSection>

      <LegalSection title="Use of the website" index={2}>
        <p>You may use our website for lawful purposes only. You agree not to:</p>
        <LegalList
          items={[
            "Violate any applicable law or regulation",
            "Send unsolicited advertising or spam through our channels",
            `Impersonate ${SITE.name}, our staff, or other customers`,
            "Interfere with the security or proper functioning of the site",
            "Copy or scrape content without our written permission",
          ]}
        />
      </LegalSection>

      <LegalSection title="Products & pricing" index={3}>
        <LegalSubheading>Product information</LegalSubheading>
        <p>
          We describe ties, bags, and accessories as accurately as we can.
          Colours may vary slightly on screen. If a piece is materially different
          from its description, contact us about a return in unused condition.
        </p>
        <LegalSubheading>Pricing</LegalSubheading>
        <p>
          Prices are shown in {SITE.currency} and may change without notice.
          Orders already confirmed are honoured at the price you paid at checkout.
        </p>
        <LegalSubheading>Availability</LegalSubheading>
        <p>
          Stock is limited by design. We may cap quantities per order or withdraw
          a piece from the edit at any time.
        </p>
      </LegalSection>

      <LegalSection title="Orders & payment" index={4}>
        <LegalSubheading>Order acceptance</LegalSubheading>
        <p>
          Your order is an offer to purchase. We may decline or cancel an order
          for reasons including stock, pricing errors, or suspected fraud.
        </p>
        <LegalSubheading>Payment</LegalSubheading>
        <p>
          We currently accept cash on delivery within Jordan. Payment is due when
          your order is delivered unless we agree otherwise in writing.
        </p>
      </LegalSection>

      <LegalSection title="Shipping & returns" index={5}>
        <LegalSubheading>Delivery</LegalSubheading>
        <p>
          We ship across Jordan. Shipping costs and timing are shown at checkout.
          Risk passes to you when the carrier takes possession of your parcel.
        </p>
        <LegalSubheading>Returns</LegalSubheading>
        <p>
          Unworn items in original condition may be returned within the period
          stated on our contact page or at the time of purchase. Refunds are
          processed after we inspect the return.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property" index={6}>
        <p>
          All content on this site — including photography, copy, and the{" "}
          {SITE.name} name — is owned by us or our licensors. You may not
          reproduce or distribute it without permission.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability" index={7}>
        <p>
          To the fullest extent permitted by law, {SITE.name} is not liable for
          indirect or consequential losses arising from your use of the website
          or products, beyond what Jordanian law requires.
        </p>
      </LegalSection>

      <LegalSection title="Changes & governing law" index={8}>
        <p>
          We may update these terms from time to time. Material changes will be
          noted on this page. These terms are governed by the laws of Jordan.
        </p>
      </LegalSection>

      <LegalContactBox />
    </LegalPageShell>
  );
};

export default TermsAndConditions;
