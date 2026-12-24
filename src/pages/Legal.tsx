import { CONTACT } from '../lib/api'
import { Link } from '../lib/router'
import { whatsappLink } from '../components/Product'

// Plain-language starting point that matches how this site works. Have it reviewed before relying on it legally.
export const legalPages = {
  '/returns': {
    title: 'Return & refund policy',
    updated: '24 December 2026',
    sections: [
      ['Check your goods first', 'Please check your order before the delivery person leaves, or before you leave our Epe store. Count the cartons or packs and look for damage, leaks and expiry dates. If something is wrong, tell us straight away.'],
      ['Damaged, wrong, missing or expired items', 'Tell us within 24 hours of delivery or pickup, so we can sort it out quickly. We will replace the item, or refund you if we cannot replace it. You do not pay for the return, the replacement or its delivery when the mistake or fault is ours. If you find a fault later, such as a bad item inside a sealed carton, stop using it and still contact us.'],
      ['If you change your mind', 'You can return a full carton or pack within 2 days of delivery or pickup if it is unopened, undamaged and in the condition you received it. Bring it to our Epe store, or pay for its transport back to us. We refund the price of the goods; a delivery fee already used is not refunded.'],
      ['What we cannot take back', 'For food safety, we cannot take back opened cartons or packs, part of a carton or pack, or goods that were damaged or badly stored after you received them, unless the item was faulty, expired or wrong when we supplied it.'],
      ['How to return something', `Message us on WhatsApp (${CONTACT.care}) or email ${CONTACT.email}. Send your order reference, what is wrong, and clear photos of the item, its label and the carton. Please wait for our reply before sending or bringing anything back, and keep the item and its packaging.`],
      ['Refunds', 'Once we have received and checked the item, or agreed the problem from your photos, we send your refund by bank transfer within 7 working days. We pay it to the account you paid from, or another account in the same name. We will never ask for your PIN, password or one-time code to pay a refund.'],
      ['Cancelling an order', 'You can cancel any time before your goods are sent out or collected, and we refund what you paid in full. Contact us on WhatsApp with your order reference as early as you can.'],
      ['Bulk and wholesale orders', 'The same rules apply to bulk orders. If a pallet or truck order needs different terms, we agree them with you in writing before you pay.'],
      ['Your legal rights', 'This policy is in addition to your rights under Nigerian consumer law, including the Federal Competition and Consumer Protection Act 2018. Nothing here takes those rights away.'],
    ],
  },
  '/privacy': {
    title: 'Privacy policy',
    updated: '26 November 2026',
    sections: [
      ['Who we are', `Atmonsur Multiglobal Resources Ltd, ${CONTACT.address}. Contact us about your data at ${CONTACT.email} or ${CONTACT.phone}.`],
      ['What we collect', 'When you place an order we collect your name, email address, phone number, delivery address and order details. When you send an enquiry we collect your name, phone number, email address and message. If you create an account we also keep your saved delivery details and your order history. Passwords are stored only in a securely scrambled (hashed) form that we cannot read.'],
      ['Payments', 'Online payments are processed by PalmPay: you pay on PalmPay’s secure checkout page, and your wallet, bank or card details are never sent to or stored by us. Where bank transfer is offered, you transfer the order total to our business account before delivery or pickup.'],
      ['How we use it', 'We use your details only to process, deliver and support your order, answer your enquiries, and keep the records the law requires. We do not sell your information or use it for marketing without your permission.'],
      ['Who we share it with', 'PalmPay (payment processing), our email provider (to notify our team of new orders and enquiries), and delivery partners where needed to deliver your order. The map on our contact page is provided by Google Maps.'],
      ['On your device', 'If you log in, we set one cookie that keeps you signed in for up to 30 days; logging out removes it. Your cart and price view are saved in your browser’s local storage so they survive a page refresh. We do not use advertising or tracking cookies.'],
      ['How long we keep it', 'We keep order records for as long as needed for accounting and legal purposes, and enquiries for as long as needed to deal with them.'],
      ['Your rights', `Under Nigeria’s data protection law you can ask to see, correct or delete the personal information we hold about you, including closing your account. You can update your details yourself on your account page, or email ${CONTACT.email} or call ${CONTACT.phone}.`],
    ],
  },
  '/terms': {
    title: 'Terms & conditions',
    updated: '24 December 2026',
    sections: [
      ['Prices', 'Prices are shown in naira and include the product only. We sell by the carton or pack, not by single sachets or pieces. For 5 or more packs of a product, contact us on WhatsApp for a discounted price. Pallet and truck (wholesale) orders are priced by quotation. We may change prices at any time, but the price you pay is the one shown at checkout.'],
      ['Delivery', 'Delivery fees are not included in the price you pay online. Contact the Atmonsur team on WhatsApp for delivery fees and details; the delivery fee is agreed with you and paid separately. Free pickup is available from our Epe store. After payment we contact you to arrange delivery or pickup.'],
      ['Payment and confirmation', 'When paying online, your order is confirmed once PalmPay reports the payment as successful. When paying by bank transfer, your order is confirmed once the full amount arrives in our account; please use your order reference as the transfer description. Goods are delivered or released only after payment.'],
      ['Availability', 'If an item you paid for turns out to be unavailable, we will contact you to offer a replacement or refund that item.'],
      ['Problems with your order', `If something is missing, damaged or wrong, contact us as soon as possible on ${CONTACT.care} or ${CONTACT.email}. Our Return & refund policy explains returns, replacements and refunds.`],
    ],
  },
} satisfies Record<string, { title: string; updated: string; sections: [string, string][] }>

export function Legal({ path }: { path: keyof typeof legalPages }) {
  const page = legalPages[path]
  return <>
    <section className="contact-hero"><div className="shell"><span className="kicker light">Atmonsur Multiglobal Resources Ltd</span><h1>{page.title}</h1><p>Last updated: {page.updated}</p></div></section>
    <section className="section shell legal">
      {page.sections.map(([heading, text]) => <div key={heading}><h2>{heading}</h2><p>{text}</p></div>)}
      {path === '/returns' && <p><a className="button whatsapp-btn" target="_blank" rel="noopener" href={whatsappLink('Hello Atmonsur, I have a problem with my order. My order reference is: ')}>Report a problem on WhatsApp</a></p>}
      {path === '/terms' && <p><Link className="text-link" to="/returns">Read our return &amp; refund policy</Link></p>}
      <p><Link className="text-link" to="/contact">Questions? Contact us</Link></p>
    </section>
  </>
}
