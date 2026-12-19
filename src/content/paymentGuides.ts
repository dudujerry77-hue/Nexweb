import type { Feature } from './features';

// Step-by-step payment guides for shop owners. The Dasenter steps follow the real payment settings page. The
// Paystack and Flutterwave steps, fees and documents were checked against their own help pages in December 2026;
// each page links to those so an owner can see the latest.

const WHERE_IN_DASENTER =
  'In Dasenter, open your store, choose Shop site settings, then Payment option. If you are publishing for the first time, Dasenter brings you to this page by itself as the last step.';

export const paymentGuides: Feature[] = [
  {
    slug: 'paystack',
    title: 'Paystack payments',
    tagline: 'Let customers pay online. The money goes to your own Paystack account.',
    category: 'Shop',
    summary: 'Create a Paystack account, get your keys and connect them to your Dasenter shop, step by step.',
    whatIsIt: ['Paystack is a payment company. Connect your own Paystack account to your Dasenter shop and customers can pay online when they order.'],
    whyItMatters: ['You do not have to check bank alerts or payment screenshots. The order is marked as paid only after Paystack confirms the payment.'],
    howItWorks: [
      'The customer fills the cart and chooses Paystack. They pay on Paystack’s own secure page, then return to a receipt.',
      'Dasenter asks Paystack to confirm the payment. The reference, amount and currency must all match the order.',
      'The money goes to your Paystack account, and Paystack pays it into your bank. Dasenter never holds it and takes no cut of your sales.',
    ],
    howToUse: [
      'Create a Paystack account and activate it.',
      'Copy your public key and secret key.',
      'Paste them into Payment option in your Dasenter shop settings.',
      'Copy the webhook URL from Dasenter into Paystack.',
      'Make one small real order to test.',
    ],
    example: ['A customer orders shoes for ₦15,000 and pays online. The order shows as paid in Dasenter, and Paystack sends the money to your bank on the next working day, less its fee.'],
    limitations: [
      'Paystack charges its own fee on each payment.',
      'Online payment cannot be used together with WhatsApp payment. You can use Paystack and Flutterwave together.',
      'The customer must enter an email address to pay online.',
      'Refunds are made from your Paystack dashboard, not from Dasenter.',
    ],
    related: ['flutterwave', 'whatsapp-orders', 'shop-site'],
    tutorial: {
      whatItDoes: 'Create your account, get your keys and start taking payments in your Dasenter shop.',
      whatYouNeed: [
        'A Dasenter store with a shop site',
        'An email address and phone number',
        'Your BVN and a government ID, such as your NIN slip, voter’s card, driver’s licence or passport',
        'A bank account in your name, or in the company’s name for a registered business',
      ],
      steps: [],
      stages: [
        {
          title: 'Create your Paystack account',
          steps: [
            'Open the Paystack sign-up page.',
            'Enter your business name, full name, email, country and password, then choose Create my account. It is free.',
            'Your account opens in Test Mode. You can look around, but you cannot take real money yet.',
          ],
          links: [{ label: 'Open Paystack sign-up', href: 'https://dashboard.paystack.com/#/signup' }],
        },
        {
          title: 'Activate it so you can take real money',
          steps: [
            'In Paystack, open the Compliance page.',
            'Choose your business type. Starter Business is for a business that is not registered with the CAC. Registered Business is for one that is.',
            'Fill in every section. A Starter Business needs a government ID, your BVN and your personal bank account. A Registered Business needs its CAC documents, proof of address and a bank account in the business name.',
            'When every section has a green tick, choose Activate Business. If something needs checking, Paystack emails you, usually within 24 hours.',
          ],
          note: 'Your ID, BVN and bank account must all belong to the same person, or activation fails. A Nigerian Starter Business can collect up to ₦8,000,000 in total. After that, you must upgrade to Registered Business.',
          links: [{ label: 'Documents needed in Nigeria', href: 'https://support.paystack.com/en/articles/2123970' }],
        },
        {
          title: 'Get your two keys',
          steps: [
            'Use the switch at the top of Paystack to choose Live. It only works after activation.',
            'Open the page with your API keys. Paystack’s help pages show it in two places: Developers, then API configuration, or on the older dashboard Settings, then API Keys & Webhooks.',
            'Copy the Live Public Key. It starts with pk_live_.',
            'Click the eye icon beside the Live Secret Key, enter your Paystack password, and copy it. It starts with sk_live_.',
          ],
          note: 'Use the normal secret key, the one that starts with sk_. Dasenter does not accept Paystack’s restricted keys. Do not delete your secret key in Paystack, because your shop needs it.',
          links: [
            { label: 'Open your Paystack keys', href: 'https://dashboard.paystack.com/v2/developers/api-configuration' },
            { label: 'Paystack help: API keys', href: 'https://support.paystack.com/en/articles/2123458' },
          ],
        },
        {
          title: 'Connect Paystack to your shop',
          steps: [
            WHERE_IN_DASENTER,
            'Tick Paystack. WhatsApp is unticked automatically, because it can only be used alone.',
            'Paste the public key and the secret key into their boxes.',
            'Choose Save payment options, or Save and publish shop if you are publishing for the first time.',
          ],
          note: 'Dasenter checks your keys with Paystack before saving. Your secret key is stored encrypted and is never shown again.',
        },
        {
          title: 'Add the webhook URL',
          intro: 'A webhook is how Paystack tells Dasenter that a customer has paid, even if they close the page too early.',
          steps: [
            'On the same Payment option page in Dasenter, copy the line called Webhook URL for your Paystack dashboard.',
            'In Paystack, open Developers, then Webhooks. On the older dashboard it is on the same page as your keys.',
            'Make sure you are in Live, paste the link into the Webhook URL box and save.',
          ],
          note: 'Every store has its own webhook URL. If you have two Dasenter shops, do not copy the link from one shop to the other.',
          links: [{ label: 'Open Paystack webhooks', href: 'https://dashboard.paystack.com/v2/developers/webhooks' }],
        },
        {
          title: 'Make one small real order',
          steps: [
            'Open your shop link as a customer and order something cheap.',
            'Choose Paystack and pay.',
            'Check that you reach the receipt and that the order shows as paid in Dasenter Orders.',
            'Check that the payment also shows in your Paystack dashboard.',
          ],
          note: 'You can practise first with the test keys, pk_test_ and sk_test_. No real money moves in Test Mode, so put your live keys in before you share your shop.',
        },
      ],
      costs: {
        title: 'Paystack fees and payout time in Nigeria',
        rows: [
          ['Local payment', '1.5% + ₦100. The ₦100 is removed below ₦2,500, and the fee is never more than ₦2,000.'],
          ['International card', '3.9% + ₦100, or 4.5% for American Express'],
          ['Money in your bank', 'Next working day. Not on weekends or public holidays.'],
          ['Dasenter’s cut of your sales', 'Nothing'],
        ],
        source: { label: 'See Paystack’s latest prices', href: 'https://support.paystack.com/en/articles/2130306' },
      },
      problems: [
        { question: '“Enter a matching Paystack public and secret key pair”', answer: 'One key is live and the other is test, or a key was not copied fully. Copy both again from the same mode.' },
        { question: '“Paystack rejected the request”', answer: 'The secret key is wrong or was replaced with a new one, or your Paystack account has a problem. Copy the secret key again and check that your account is active.' },
        { question: 'I generated a new secret key in Paystack', answer: 'Paste the new one into Payment option in Dasenter too. Online payment stops working when the old key expires.' },
        { question: 'A customer paid but the order is not marked as paid', answer: 'Find the payment in your Paystack dashboard first. If it was successful, check that the webhook URL in Paystack is the one shown in Dasenter for that same store. Do not ask the customer to pay again.' },
        { question: 'I am not in Nigeria', answer: 'Paystack’s help pages also cover Ghana, Kenya, South Africa, Côte d’Ivoire and Egypt. Documents and fees are different there. Your product prices must be in a currency your Paystack account accepts.' },
      ],
      successLooksLike: 'Your test order shows as paid in Dasenter, and the same payment shows in your Paystack dashboard.',
      commonMistake: 'Leaving the test keys in. The shop looks like it is working, but customers are not really paying. Check that your public key starts with pk_live_ before you share your shop.',
    },
  },
  {
    slug: 'flutterwave',
    title: 'Flutterwave payments',
    tagline: 'Let customers pay online. The money goes to your own Flutterwave account.',
    category: 'Shop',
    summary: 'Create a Flutterwave account, get your keys and secret hash, and connect them to your Dasenter shop.',
    whatIsIt: ['Flutterwave is a payment company. Connect your own Flutterwave account to your Dasenter shop and customers can pay online when they order.'],
    whyItMatters: ['The order is marked as paid only after Flutterwave confirms the payment, so you do not have to check bank alerts yourself. You can also offer it beside Paystack, so customers have a second way to pay.'],
    howItWorks: [
      'The customer fills the cart and chooses Flutterwave. They pay on Flutterwave’s own secure page, then return to a receipt.',
      'Dasenter asks Flutterwave to confirm the payment. The reference, amount and currency must all match the order.',
      'The money goes to your Flutterwave account. Dasenter never holds it and takes no cut of your sales.',
    ],
    howToUse: [
      'Create a Flutterwave account and complete its checks.',
      'Copy your public key and secret key.',
      'Set a webhook URL and a secret hash in Flutterwave.',
      'Paste the keys and the same secret hash into Payment option in Dasenter.',
      'Make one small real order to test.',
    ],
    example: ['A restaurant turns on both Paystack and Flutterwave. At checkout the customer picks one, and the order shows as paid once that company confirms it.'],
    limitations: [
      'Flutterwave charges its own fee on each payment.',
      'Online payment cannot be used together with WhatsApp payment. You can use Flutterwave and Paystack together.',
      'The customer must enter an email address to pay online.',
      'Refunds are made from your Flutterwave dashboard, not from Dasenter.',
    ],
    related: ['paystack', 'whatsapp-orders', 'shop-site'],
    tutorial: {
      whatItDoes: 'Create your account, get your keys and start taking payments in your Dasenter shop.',
      whatYouNeed: [
        'A Dasenter store with a shop site',
        'An email address and phone number',
        'Your BVN and NIN',
        'A valid ID: NIN slip, international passport or driver’s licence',
        'A website or social media page for your business, because Flutterwave asks for one',
      ],
      steps: [],
      stages: [
        {
          title: 'Create your Flutterwave account',
          steps: [
            'Open the Flutterwave sign-up page and create a business account. It is free.',
            'Choose your account type. Starter is for a business that is not registered. Registered Business is for a business name or a company.',
            'Your account opens in Test Mode. You cannot take real money yet.',
          ],
          links: [{ label: 'Open Flutterwave sign-up', href: 'https://app.flutterwave.com/register' }],
        },
        {
          title: 'Complete the checks so you can take real money',
          steps: [
            'Log in and complete the business verification (KYC) Flutterwave asks for.',
            'For a Starter account, have your BVN, NIN, ID, proof of home address (it asks for your electricity meter number), your expected monthly sales, and your website or social media page.',
            'For a registered business, add your CAC documents too.',
            'Wait for approval. Live payments stay off until Flutterwave approves you.',
          ],
          note: 'The name on the account must match your BVN and NIN. Use the original ID, not a photocopy, and make sure it has not expired.',
          links: [{ label: 'Documents needed in Nigeria', href: 'https://flutterwave.com/ng/support/onboarding/onboarding-requirements-for-using-flutterwave-in-nigeria' }],
        },
        {
          title: 'Get your two keys',
          steps: [
            'In Flutterwave, open Settings. Use the switch in the menu to leave Test Mode and go Live.',
            'Under Developers, open API Keys.',
            'Copy the Public key. It starts with FLWPUBK-.',
            'Copy the Secret key. It starts with FLWSECK-.',
          ],
          note: 'You do not need the Encryption key. If you see a Client ID and Client Secret instead, those belong to Flutterwave’s newer system (v4) and do not work with Dasenter. Look for an option to use the v3 keys, or ask Flutterwave support for them.',
          links: [
            { label: 'Open Flutterwave', href: 'https://app.flutterwave.com/login' },
            { label: 'Flutterwave help: API keys', href: 'https://developer.flutterwave.com/v3.0.0/docs/authentication' },
          ],
        },
        {
          title: 'Set the webhook URL and secret hash',
          intro: 'The webhook is how Flutterwave tells Dasenter that a customer has paid. The secret hash is a password you make up, so Dasenter knows the message is really from your Flutterwave account.',
          steps: [
            WHERE_IN_DASENTER,
            'Tick Flutterwave and copy the line called Webhook URL for your Flutterwave dashboard.',
            'In Flutterwave, open Settings, then Webhooks, and paste the link into the URL box.',
            'Make up a secret hash of at least 8 letters and numbers, and type it into the secret hash box. Keep a copy for the next step.',
            'Tick all the boxes on that page and save.',
          ],
          note: 'Do not use your Flutterwave password or your secret key as the secret hash. Every store has its own webhook URL.',
          links: [{ label: 'Flutterwave help: webhooks', href: 'https://developer.flutterwave.com/docs/webhooks' }],
        },
        {
          title: 'Connect Flutterwave to your shop',
          steps: [
            'Go back to Payment option in Dasenter and make sure Flutterwave is ticked.',
            'Paste the public key and the secret key into their boxes.',
            'Type the same secret hash you saved in Flutterwave.',
            'Choose Save payment options, or Save and publish shop if you are publishing for the first time.',
          ],
          note: 'Dasenter checks your keys with Flutterwave before saving. Your secret key and secret hash are stored encrypted and are never shown again.',
        },
        {
          title: 'Make one small real order',
          steps: [
            'Open your shop link as a customer and order something cheap.',
            'Choose Flutterwave and pay.',
            'Check that you reach the receipt and that the order shows as paid in Dasenter Orders.',
            'Check that the payment also shows in your Flutterwave dashboard.',
          ],
          note: 'You can practise first with the test keys, which have _TEST in them. No real money moves in Test Mode, so put your live keys in before you share your shop.',
          links: [{ label: 'Flutterwave test cards', href: 'https://developer.flutterwave.com/docs/testing' }],
        },
      ],
      costs: {
        title: 'Flutterwave fees and payout time in Nigeria',
        rows: [
          ['Local payment', '2%, plus 7.5% VAT on the fee'],
          ['International card', '4.8%, plus 7.5% VAT on the fee'],
          ['Who pays the fee', 'The customer, unless you change it in your Flutterwave dashboard'],
          ['Payout, local payments', 'Next working day. Friday and weekend payments are paid on Monday.'],
          ['Payout, international payments', 'About 5 working days'],
          ['Dasenter’s cut of your sales', 'Nothing'],
        ],
        source: { label: 'See Flutterwave’s latest prices', href: 'https://flutterwave.com/ng/pricing' },
      },
      problems: [
        { question: '“Enter a matching Flutterwave public and secret key pair”', answer: 'One key is live and the other is test, a key was not copied fully, or these are the newer v4 keys. Copy the FLWPUBK and FLWSECK keys again from the same mode.' },
        { question: '“Add the secret hash you set in Flutterwave”', answer: 'The secret hash box is empty. Set one in Flutterwave under Settings, Webhooks, then type the same one in Dasenter.' },
        { question: '“Flutterwave rejected the request”', answer: 'The secret key is wrong or old, or your account is not ready. If you used Generate new keys in Flutterwave, all the old keys stop working, so paste the new ones into Dasenter.' },
        { question: 'A customer paid but the order is not marked as paid', answer: 'Find the payment in your Flutterwave dashboard first. If it was successful, check that the webhook URL is the one for that same store and that the secret hash is exactly the same in both places. Do not ask the customer to pay again.' },
      ],
      successLooksLike: 'Your test order shows as paid in Dasenter, and the same payment shows in your Flutterwave dashboard.',
      commonMistake: 'Typing a different secret hash in Dasenter and Flutterwave. Dasenter then refuses Flutterwave’s messages, and an order may not be marked as paid if the customer closes the page early.',
    },
  },
];
