import type { Metadata } from "next";
import Link from "next/link";

import { RESERVATION_MINUTES } from "@/features/orders/constants";
import {
  ContactDetails,
  LegalPage,
} from "@/features/legal/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms for buying birds, hatching eggs and supplies from ${site.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms apply when you use this website or buy from {site.name}{" "}
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a poultry and bird farm in{" "}
        {site.location}, Kenya. By creating an account or placing an order you
        agree to them. Our{" "}
        <Link href="/privacy">Privacy Policy</Link> explains how we handle your
        personal data.
      </p>

      <h2>1. Your account</h2>
      <ul>
        <li>You must be 18 or over to create an account or place an order.</li>
        <li>Give us accurate details, especially your phone number.</li>
        <li>
          Keep your password safe. You are responsible for orders placed from
          your account.
        </li>
      </ul>

      <h2>2. Listings and prices</h2>
      <ul>
        <li>
          Prices are in Kenya Shillings (KES). Hatching eggs are priced per egg
          and may have a minimum order.
        </li>
        <li>
          Live birds are photographed and described as individuals. Feather
          colour and condition can change naturally as birds grow and moult.
        </li>
        <li>
          If a listing has an obvious mistake, such as a wrong price, we will
          contact you before going ahead and you can cancel for a full refund.
        </li>
      </ul>

      <h2>3. Ordering and payment</h2>
      <ul>
        <li>
          When you place an order we hold the items for you for{" "}
          {RESERVATION_MINUTES} minutes while you pay. If payment is not
          completed in that time, the order is cancelled and the items go back
          on sale.
        </li>
        <li>
          You pay by M-Pesa or card, through Paystack. Your order is confirmed
          once we receive payment.
        </li>
        <li>
          We will never ask for your M-Pesa PIN or card details. Only enter
          them in the secure Paystack payment window or on your own phone.
        </li>
      </ul>

      <h2>4. Delivery and pickup</h2>
      <ul>
        <li>
          <strong>Farm pickup</strong> in {site.town} is free. You can inspect
          your order before you take it home.
        </li>
        <li>
          <strong>Delivery</strong> is available across Kenya in ventilated
          crates. The delivery fee is not included at checkout: we call you to
          agree it after you order, before we dispatch.
        </li>
        <li>
          Please make sure someone can receive live birds promptly on arrival.
        </li>
      </ul>

      <h2>5. Live-arrival guarantee</h2>
      <p>
        Live birds are covered by a 48-hour live-arrival guarantee. If a bird
        arrives dead or seriously unwell, contact us within 48 hours of
        delivery with photos or a video. We will then offer a replacement bird
        of the same value, or a refund of that bird&rsquo;s price.
      </p>
      <p>
        The guarantee does not cover problems caused after delivery, such as
        poor housing, predators, or mixing the bird with sick flocks.
      </p>

      <h2>6. Hatching eggs</h2>
      <p>
        Each egg listing states its fertility guarantee period. If eggs prove
        infertile within that period, contact us with candling photos and we
        will replace or refund the infertile eggs. Hatching also depends on
        shipping and on your incubator, temperature and humidity, so we cannot
        guarantee how many eggs will hatch.
      </p>

      <h2>7. Cancellations and refunds</h2>
      <ul>
        <li>
          You can cancel a paid order for a full refund at any time before it
          is dispatched or collected.
        </li>
        <li>
          After dispatch or collection, refunds are given under the guarantees
          in sections 5 and 6, or where Kenyan consumer law requires it.
        </li>
        <li>
          Supplies that are unused and in their original packaging can be
          returned within 7 days of receipt. You pay the cost of returning
          them.
        </li>
        <li>Refunds are paid back to the method you paid with.</li>
      </ul>

      <h2>8. Caring for your birds</h2>
      <p>
        Once you receive your birds, you are responsible for their welfare and
        for any permits your county or national rules require for keeping
        them. Articles on our blog are general guidance, not veterinary
        advice: please consult a vet about sick animals.
      </p>

      <h2>9. Using this website</h2>
      <p>
        Do not misuse the site, for example by trying to get into other
        people&rsquo;s accounts or to interfere with how it works. The photos
        and text on this site belong to {site.name}; please ask before reusing
        them.
      </p>

      <h2>10. Our liability</h2>
      <p>
        To the extent the law allows, our total liability for any order is
        limited to the amount you paid for it. Nothing in these terms takes
        away your rights under the Consumer Protection Act, 2012 or other
        Kenyan law.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of Kenya, and the courts of Kenya
        have jurisdiction over any dispute.
      </p>

      <h2>12. Changes and contact</h2>
      <p>
        We may update these terms. The version on this page on the day you
        order is the one that applies to that order. Questions? Contact us:
      </p>
      <ContactDetails />
    </LegalPage>
  );
}
