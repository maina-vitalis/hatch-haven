import type { Metadata } from "next";
import Link from "next/link";

import {
  ContactDetails,
  LegalPage,
} from "@/features/legal/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal data.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal data {site.name} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) collects when you use this website, why we collect
        it, and your rights over it. We are a poultry and bird farm in{" "}
        {site.location}, Kenya, and we handle your data in line with the
        Kenya Data Protection Act, 2019.
      </p>

      <h2>1. Who is responsible for your data</h2>
      <p>
        {site.name} is the data controller for the personal data described
        here. You can reach us at:
      </p>
      <ContactDetails />

      <h2>2. What we collect</h2>
      <ul>
        <li>
          <strong>Account details:</strong> your name, email address and
          password. We store passwords only in a scrambled (hashed) form that
          we cannot read.
        </li>
        <li>
          <strong>Google sign-in:</strong> if you choose &ldquo;Continue with
          Google&rdquo;, Google shares your name, email address and profile
          picture with us. See section 3.
        </li>
        <li>
          <strong>Orders:</strong> the name and phone number you give at
          checkout, how you want to receive your order (delivery or farm
          pickup), your delivery town, any delivery notes, and the products,
          quantities and prices you ordered.
        </li>
        <li>
          <strong>Payments:</strong> the phone number you give us, the amount,
          the payment reference, the payment method and whether the payment
          succeeded. Payments are handled by Paystack. We never see or store
          your card details or your M-Pesa PIN.
        </li>
        <li>
          <strong>Sign-in records:</strong> when you are signed in, we keep
          your IP address and browser type with your session, to keep your
          account secure.
        </li>
        <li>
          <strong>Messages:</strong> anything you send us by WhatsApp, phone or
          email.
        </li>
        <li>
          <strong>Saved in your browser:</strong> your shopping cart and your
          light or dark theme choice are saved on your own device, and a
          sign-in cookie keeps you signed in. If you accept analytics
          cookies, we also collect usage statistics. See section 4.
        </li>
      </ul>

      <h2>3. Google user data</h2>
      <p>
        When you sign in with Google, we ask only for your basic profile: your
        name, email address and profile picture. We use this information only
        to create your account and sign you in. We do not use it for
        advertising, we do not sell it, and we do not share it with anyone
        except as described in this policy or when the law requires it.
      </p>
      <p>
        {site.name}&rsquo;s use and transfer of information received from
        Google APIs will adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>
        You can remove our access at any time from your{" "}
        <a
          href="https://myaccount.google.com/connections"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Account settings
        </a>
        .
      </p>

      <h2>4. Cookies and analytics</h2>
      <p>
        With your permission, we use Google Analytics to understand how visitors use the website: which pages
        they view, how they found us, and roughly what device and region they
        use. We use this only to improve the site. We do not use it for
        advertising and we do not sell it.
      </p>
      <p>
        These tools set cookies and send Google your IP address and
        browsing activity on this site, and Google may process it outside
        Kenya. Nothing is collected until you choose{" "}
        <strong>Accept</strong> on the cookie banner. If you choose{" "}
        <strong>Decline</strong>, or ignore the banner, analytics stays off.
        The site works the same either way.
      </p>
      <p>
        We remember your choice in your browser. To change it, clear this
        site&rsquo;s data in your browser settings and the banner will appear
        again. You can also block analytics with Google&rsquo;s{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
        >
          opt-out browser add-on
        </a>
        . Learn more in{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
        >
          how Google uses data from sites that use its services
        </a>
        .
      </p>

      <h2>5. How we use your data</h2>
      <ul>
        <li>To create your account and sign you in.</li>
        <li>
          To send you sign-in, verification and password reset codes by email.
        </li>
        <li>
          To take your order, confirm your payment and reserve your
          birds, eggs or supplies.
        </li>
        <li>
          To call or message you to agree the delivery fee and arrange
          delivery or pickup.
        </li>
        <li>To answer your questions and handle guarantee claims.</li>
        <li>To keep the website secure and prevent fraud.</li>
        <li>To keep the business and tax records Kenyan law requires.</li>
      </ul>
      <p>
        We use your data because we need it to carry out your order (our
        contract with you), because the law requires it (for example tax
        records), or because we have a legitimate interest in running a secure
        shop. We do not sell your data and we do not send you marketing
        without your consent.
      </p>

      <h2>6. Who we share it with</h2>
      <p>We share only what each service needs to do its job:</p>
      <ul>
        <li>
          <strong>Paystack:</strong> your email address, the amount and, if you
          pay by M-Pesa or card, the details you enter in their payment
          window, to take your payment.
        </li>
        <li>
          <strong>Google:</strong> if you choose to sign in with Google, and,
          only if you accept analytics cookies, for Google Analytics (see
          section 4).
        </li>
        <li>
          <strong>Resend:</strong> your email address, to deliver the codes we
          email you.
        </li>
        <li>
          <strong>Couriers:</strong> your name, phone number and delivery town,
          to deliver your order.
        </li>
        <li>
          <strong>Vercel:</strong> hosts this website. Like any web host, it
          processes your requests, including your IP address, to serve the
          pages.
        </li>
        <li>
          <strong>Neon:</strong> our database provider, which stores account,
          order and payment records on our behalf.
        </li>
        <li>
          <strong>Authorities:</strong> when Kenyan law requires us to.
        </li>
      </ul>
      <p>
        Some of these providers store data outside Kenya. When that happens we
        use providers that protect personal data to the standard the Data
        Protection Act requires.
      </p>

      <h2>7. How long we keep it</h2>
      <ul>
        <li>Account details: until you ask us to delete your account.</li>
        <li>
          Order and payment records: for as long as Kenyan tax and accounting
          law requires, then deleted.
        </li>
        <li>Sign-in records: until your session ends or expires.</li>
      </ul>

      <h2>8. Your rights</h2>
      <p>Under the Data Protection Act, 2019 you have the right to:</p>
      <ul>
        <li>be told how we use your data (this policy);</li>
        <li>get a copy of the data we hold about you;</li>
        <li>have wrong data corrected;</li>
        <li>
          have your data deleted, unless the law requires us to keep it;
        </li>
        <li>object to or limit how we use it;</li>
        <li>withdraw any consent you gave.</li>
      </ul>
      <p>
        To use any of these rights, contact us using the details in section 1.
        We will reply within the time the law allows. If you are unhappy with
        our answer, you can complain to the{" "}
        <a
          href="https://www.odpc.go.ke"
          target="_blank"
          rel="noopener noreferrer"
        >
          Office of the Data Protection Commissioner
        </a>
        .
      </p>

      <h2>9. How we protect it</h2>
      <p>
        The site uses encrypted connections (HTTPS), passwords are stored
        hashed, and only farm staff who need it can see order details.
      </p>

      <h2>10. Children</h2>
      <p>
        Accounts and orders are for people aged 18 or over. We do not knowingly
        collect data from children.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        If we change this policy, we will update it on this page and change the
        date at the top. Please also read our{" "}
        <Link href="/terms">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
