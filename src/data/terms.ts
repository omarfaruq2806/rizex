export type TermsBlock =
  | { type: 'p'; text: string; lead?: string }
  | { type: 'subheading'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'kv'; items: { label: string; value: string; href?: string }[] };

export interface TermsSection {
  id: string;
  number: string;
  title: string;
  blocks: TermsBlock[];
}

export const TERMS_METADATA = {
  lastUpdated: 'December 22, 2026',
  effectiveDate: 'December 22, 2026',
  companyName: 'RizeX',
  jurisdiction: 'Bangladesh',
  tagline: 'RizeX — Digital Solutions for Your Business.',
};

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction',
    blocks: [
      { type: 'p', text: 'Welcome to RizeX.' },
      {
        type: 'p',
        text: 'RizeX is a digital service provider offering website design, website development, custom-coded solutions, eCommerce development, business automation, and other digital services.',
      },
      {
        type: 'p',
        text: 'These Terms & Conditions govern your access to and use of our website, services, and business engagements.',
      },
      {
        type: 'p',
        text: 'By accessing our website, requesting a quotation, placing an order, making a payment, or engaging our services, you agree to these Terms & Conditions. If you do not agree, please do not proceed with our services.',
      },
    ],
  },
  {
    id: 'scope-of-services',
    number: '02',
    title: 'Scope of Services',
    blocks: [
      {
        type: 'p',
        text: 'RizeX provides digital solutions based on individual client requirements. Our services may include:',
      },
      {
        type: 'ul',
        items: [
          'Website Design & Development',
          'Custom Website Development',
          'WordPress Website Development',
          'eCommerce Website Development',
          'UI/UX Design',
          'Business Website Solutions',
          'Web Application Development',
          'Custom-Coded Solutions',
          'Business Process Automation',
          'API Integration',
          'Website Maintenance & Support',
          'Other agreed digital services',
        ],
      },
      {
        type: 'p',
        text: 'The exact scope, features, deliverables, pricing, and timeline will be defined in a separate proposal, quotation, or written agreement. Any service not explicitly mentioned in the approved project agreement is outside the agreed scope.',
      },
    ],
  },
  {
    id: 'project-agreement',
    number: '03',
    title: 'Project Agreement & Approval',
    blocks: [
      {
        type: 'p',
        text: 'Before starting a project, RizeX may provide a proposal, quotation, project brief, or service agreement, which may include:',
      },
      {
        type: 'ul',
        items: [
          'Project requirements and objectives',
          'Scope of work and deliverables',
          'Project cost and payment structure',
          'Estimated completion timeline',
          'Included revisions',
          'Technical requirements',
          'Additional services and exclusions',
        ],
      },
      {
        type: 'p',
        text: 'A project officially begins once the client approves the agreed terms and pays the required advance.',
      },
      {
        type: 'p',
        text: 'In case of any conflict between these general Terms & Conditions and a project-specific written agreement, the project-specific agreement takes precedence for that project.',
      },
    ],
  },
  {
    id: 'payment-policy',
    number: '04',
    title: 'Payment Policy',
    blocks: [
      {
        type: 'p',
        text: 'All service fees will be communicated and agreed upon before the project begins. Unless otherwise agreed in writing:',
      },
      {
        type: 'ul',
        items: [
          '40% advance payment is required to start the project.',
          'The remaining 60% is payable before the website is launched or handed over.',
          'Final delivery, launch, or transfer of ownership may be withheld until all outstanding payments are cleared.',
          'Additional services and approved scope changes may incur extra charges.',
        ],
      },
      { type: 'subheading', text: 'Payment methods' },
      {
        type: 'ul',
        items: [
          'Within Bangladesh: bank transfer, bKash, Nagad, and other agreed methods.',
          'International: Stripe, Payoneer, bank transfer, and PayPal where available.',
        ],
      },
      {
        type: 'p',
        text: 'For recurring services, including maintenance, hosting, and support, payment terms will be specified separately.',
      },
    ],
  },
  {
    id: 'revisions-and-modifications',
    number: '05',
    title: 'Revisions & Modifications',
    blocks: [
      {
        type: 'p',
        text: 'RizeX values client feedback and aims to deliver solutions that meet the agreed requirements.',
      },
      {
        type: 'p',
        text: 'Unless the proposal states otherwise, included revision rounds are: Starter 1, Business 2, Premium 3.',
      },
      {
        type: 'p',
        text: 'Revisions beyond the included rounds may or may not be charged, depending on the work involved. Any charge will be communicated before the work begins.',
      },
      { type: 'p', text: 'The following may be considered additional work:' },
      {
        type: 'ul',
        items: [
          'New pages or sections outside the agreed scope',
          'New features or functionalities',
          'Major design direction changes after approval',
          'Additional integrations',
          'Changes to previously approved requirements',
          'Rebuilding completed sections due to changed preferences',
        ],
      },
      {
        type: 'p',
        text: 'Additional work may require extra fees and an adjusted delivery timeline.',
      },
    ],
  },
  {
    id: 'client-responsibilities',
    number: '06',
    title: 'Client Responsibilities',
    blocks: [
      { type: 'p', text: 'The client agrees to:' },
      {
        type: 'ul',
        items: [
          'Provide accurate project information and requirements.',
          'Supply necessary content, images, logos, and branding materials.',
          'Provide required access credentials and technical information.',
          'Review submitted work and provide feedback within a reasonable timeframe.',
          'Ensure that supplied materials are legally owned or properly licensed.',
          'Make payments according to the agreed schedule.',
          'Appoint an authorized representative for communication and approvals where necessary.',
        ],
      },
      {
        type: 'p',
        text: 'Delays caused by missing content, late feedback, incomplete information, or unavailable access may affect the timeline.',
      },
    ],
  },
  {
    id: 'timeline-and-delivery',
    number: '07',
    title: 'Project Timeline & Delivery',
    blocks: [
      {
        type: 'p',
        text: 'The delivery period will be communicated before the project begins and is counted from the day after the advance payment is received.',
      },
      {
        type: 'p',
        text: 'If the client does not respond or provide required materials or feedback for 7 days, the project will be paused and a revised delivery schedule will be arranged.',
      },
      {
        type: 'p',
        lead: 'Late delivery:',
        text: 'If RizeX fails to deliver within the agreed period, RizeX will refund 20% of the amount the client has paid. Delays caused by the client, third-party services, or events described in Section 19 extend the delivery period and do not count as late delivery.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    number: '08',
    title: 'Intellectual Property & Ownership',
    blocks: [
      {
        type: 'p',
        text: 'Upon receipt of full payment, ownership of the specifically agreed final deliverables transfers to the client, subject to applicable third-party licences and any written exceptions.',
      },
      {
        type: 'p',
        text: 'RizeX retains ownership of its pre-existing materials, including reusable code components, development frameworks and libraries, internal tools and utilities, design systems and methodologies, proprietary workflows, and pre-existing templates and resources.',
      },
      {
        type: 'p',
        text: 'Where such materials are incorporated into a final deliverable, the client receives the necessary licence to use them as part of that deliverable.',
      },
      {
        type: 'p',
        text: 'Third-party themes, plugins, fonts, stock images, software, and other licensed materials remain subject to their owners’ licensing terms. RizeX does not transfer ownership of third-party intellectual property it does not own.',
      },
    ],
  },
  {
    id: 'third-party-services',
    number: '09',
    title: 'Third-Party Services & Integrations',
    blocks: [
      {
        type: 'p',
        text: 'Some projects may require external services, such as domain registrars, web hosting, payment gateways, third-party APIs, WordPress plugins and themes, cloud platforms, email services, analytics and marketing tools, and other subscriptions.',
      },
      {
        type: 'p',
        text: 'Third-party fees, subscriptions, licences, and usage charges are not included unless explicitly stated in the project agreement.',
      },
      {
        type: 'p',
        text: 'RizeX is not responsible for interruptions, policy changes, price increases, security incidents, or failures caused by third-party providers beyond its reasonable control.',
      },
    ],
  },
  {
    id: 'hosting-domain-maintenance',
    number: '10',
    title: 'Website Hosting, Domain & Maintenance',
    blocks: [
      {
        type: 'p',
        text: 'The domain and hosting are registered in the client’s name, and the client pays for them, including renewals.',
      },
      {
        type: 'p',
        text: 'Ongoing maintenance and technical support are separate services unless explicitly included in a package or written agreement. Website development does not include lifetime maintenance or unlimited technical support.',
      },
    ],
  },
  {
    id: 'testing-and-acceptance',
    number: '11',
    title: 'Testing, Approval & Acceptance',
    blocks: [
      {
        type: 'p',
        text: 'Before final delivery, RizeX may provide an opportunity for the client to review and test the completed work, including functionality, design, content, and project requirements.',
      },
      {
        type: 'p',
        text: 'Issues that do not match the approved specifications should be reported within the agreed review period.',
      },
      {
        type: 'p',
        text: 'Once the client approves the deliverables, or the project is launched with the client’s authorization, the work may be considered accepted, subject to remaining contractual obligations and warranty rights.',
      },
      {
        type: 'p',
        text: 'New features or changes requested after approval are additional work unless they qualify as corrections within the agreed scope.',
      },
    ],
  },
  {
    id: 'free-support-warranty',
    number: '12',
    title: 'Free Support & Warranty',
    blocks: [
      {
        type: 'p',
        text: 'Free support after delivery is: Starter 7 days, Business 30 days, Premium 60 days.',
      },
      {
        type: 'p',
        text: 'It covers only fixing bugs that arise from RizeX’s own work. The following are excluded:',
      },
      {
        type: 'ul',
        items: [
          'New feature requests',
          'Client-made code or configuration changes',
          'Unauthorized third-party modifications',
          'Hosting or server failures outside RizeX’s control',
          'Third-party plugin, API, or software updates',
          'Malware or security incidents caused by external factors',
          'Issues resulting from improper use',
        ],
      },
      {
        type: 'p',
        text: 'Ongoing maintenance, updates, security monitoring, backups, and extended support require a separate agreement.',
      },
    ],
  },
  {
    id: 'cancellation-and-refunds',
    number: '13',
    title: 'Cancellation, Refund & Termination',
    blocks: [
      {
        type: 'p',
        text: 'Either party may request termination by written notice. If the client cancels:',
      },
      {
        type: 'ul',
        items: [
          'Within 24 hours of paying the advance: the advance is refunded, less transaction fees.',
          'After 24 hours, before the first design is shown: 50% of the advance is retained for work done and the rest is refunded.',
          'After the first design is shown: the advance is not refunded.',
        ],
      },
      {
        type: 'p',
        text: 'Approved third-party expenses already incurred are not refundable.',
      },
      {
        type: 'p',
        text: 'If RizeX is unable to continue a project for reasons within its control, both parties will agree a reasonable settlement based on the work completed and payments received.',
      },
      {
        type: 'p',
        text: 'RizeX may suspend or terminate services in cases of non-payment, fraudulent activity, abusive or threatening behaviour, illegal use of services, or material breach of the agreed terms.',
      },
      {
        type: 'p',
        text: 'Any termination or refund remains subject to applicable law and the specific project agreement.',
      },
    ],
  },
  {
    id: 'confidentiality-and-privacy',
    number: '14',
    title: 'Confidentiality & Privacy',
    blocks: [
      {
        type: 'p',
        text: 'Information shared during a project, including business strategies, login credentials, financial information, and internal documents, will be handled with reasonable care.',
      },
      {
        type: 'p',
        text: 'Neither party should disclose confidential information to unauthorized third parties, except where legally required or necessary for approved service delivery.',
      },
      {
        type: 'p',
        text: 'RizeX may use trusted service providers or subcontractors where reasonably necessary, subject to appropriate confidentiality obligations.',
      },
      {
        type: 'p',
        text: 'Personal information collected through our website or services is handled according to our Privacy Policy.',
      },
    ],
  },
  {
    id: 'portfolio-rights',
    number: '15',
    title: 'Portfolio & Promotional Rights',
    blocks: [
      {
        type: 'p',
        text: 'Unless otherwise agreed in writing, RizeX may display publicly available project work and identify the client as a project reference after launch.',
      },
      {
        type: 'p',
        text: 'Confidential information, private business data, login credentials, and unpublished materials will not be disclosed.',
      },
      {
        type: 'p',
        text: 'Clients who do not want their project shown must tell RizeX in writing before the project begins.',
      },
    ],
  },
  {
    id: 'seo-performance-results',
    number: '16',
    title: 'SEO, Performance & Business Results',
    blocks: [
      {
        type: 'p',
        text: 'RizeX may implement technical SEO foundations, performance optimizations, and other agreed improvements. RizeX does not guarantee:',
      },
      {
        type: 'ul',
        items: [
          'Specific search engine rankings',
          'A fixed amount of website traffic',
          'A number of sales or leads',
          'Revenue growth or business success',
          'Uninterrupted website availability',
          'Specific advertising or marketing outcomes',
        ],
      },
      {
        type: 'p',
        text: 'Any measurable targets or service-level commitments must be expressly agreed in writing.',
      },
    ],
  },
  {
    id: 'security-and-data',
    number: '17',
    title: 'Security & Client Data',
    blocks: [
      {
        type: 'p',
        text: 'RizeX takes reasonable steps to protect project information and digital assets, but no website or online service can be guaranteed completely secure.',
      },
      {
        type: 'p',
        text: 'Clients are responsible for keeping their account credentials secure and controlling access to their business accounts.',
      },
      {
        type: 'p',
        text: 'Unless separately agreed, RizeX does not monitor or manage the client’s ongoing data security, backups, or regulatory compliance. Where RizeX processes personal data on a client’s behalf, a separate data processing agreement may be needed.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '18',
    title: 'Limitation of Liability',
    blocks: [
      {
        type: 'p',
        text: 'To the maximum extent permitted by law, RizeX is not liable for indirect, incidental, special, or consequential losses, including loss of profits, opportunities, revenue, or data arising from circumstances beyond its reasonable control.',
      },
      {
        type: 'p',
        text: 'RizeX’s liability for a claim arising from a project is generally limited to the fees actually paid for the affected service.',
      },
      {
        type: 'p',
        text: 'Nothing in these terms excludes liability that cannot legally be excluded, including liability for fraud.',
      },
    ],
  },
  {
    id: 'force-majeure',
    number: '19',
    title: 'Force Majeure',
    blocks: [
      {
        type: 'p',
        text: 'Neither party is in breach for delays or failures caused by circumstances beyond reasonable control, such as natural disasters, government restrictions, internet or infrastructure outages, cyberattacks, war or civil unrest, public emergencies, or major third-party service disruptions.',
      },
      {
        type: 'p',
        text: 'The affected party should notify the other as soon as reasonably possible, and both will make reasonable efforts to minimize the impact and resume.',
      },
    ],
  },
  {
    id: 'communication-and-approvals',
    number: '20',
    title: 'Communication & Official Approvals',
    blocks: [
      {
        type: 'p',
        text: 'Project communication may take place through email, messaging platforms, project management tools, or other agreed channels.',
      },
      {
        type: 'p',
        text: 'Important decisions, including approvals, additional costs, scope changes, and cancellation requests, should be documented in writing. RizeX may rely on written instructions from the client’s authorized representative.',
      },
    ],
  },
  {
    id: 'changes-to-terms',
    number: '21',
    title: 'Changes to These Terms',
    blocks: [
      {
        type: 'p',
        text: 'RizeX may update these Terms & Conditions when necessary. Updated terms will be published on our website with a revised date. Changes apply to future engagements; existing projects remain governed by their accepted agreements unless both parties agree otherwise or the law requires it.',
      },
    ],
  },
  {
    id: 'governing-law',
    number: '22',
    title: 'Governing Law & Dispute Resolution',
    blocks: [
      {
        type: 'p',
        text: 'These Terms & Conditions are governed by the laws of Bangladesh, subject to mandatory legal protections that apply.',
      },
      {
        type: 'p',
        text: 'Both parties should first try to resolve any dispute through good-faith discussion. If that fails, either party may pursue remedies through the competent courts or dispute resolution mechanisms in Bangladesh.',
      },
    ],
  },
  {
    id: 'general-provisions',
    number: '23',
    title: 'General Provisions',
    blocks: [
      {
        type: 'p',
        text: 'If any provision is found invalid or unenforceable, the remaining provisions continue to apply. Failure to enforce a provision is not a permanent waiver.',
      },
      {
        type: 'p',
        text: 'These Terms & Conditions, with the applicable proposal and written agreements, form the understanding between RizeX and the client.',
      },
    ],
  },
  {
    id: 'contact-information',
    number: '24',
    title: 'Contact Information',
    blocks: [
      {
        type: 'kv',
        items: [
          { label: 'Business Name', value: 'RizeX' },
          {
            label: 'Website',
            value: 'https://rizexdigital.com',
            href: 'https://rizexdigital.com',
          },
          {
            label: 'Email',
            value: 'support@rizexdigital.com',
            href: 'mailto:support@rizexdigital.com',
          },
          {
            label: 'WhatsApp',
            value: '+880 1797-317530',
            href: 'https://wa.me/8801797317530',
          },
          { label: 'Location', value: 'Bangladesh' },
        ],
      },
    ],
  },
];
