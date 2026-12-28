// Site-wide settings. Edit these to change names, links and the newsletter form.

export const site = {
  name: 'what is the best?',
  title: 'What is the best thing that could happen?',
  description:
    'Writing, stories, video and small apps about one question: what is the best thing that could happen? A place to practice connecting, gathering and building each other up.',

  // Newsletter signup. Paste the form "action" URL from your email provider
  // (Buttondown, ConvertKit, Mailchimp, etc.). While this is empty, the site
  // shows "Newsletter coming soon" instead of a form that goes nowhere.
  signupAction: '',
  // The name of the email field your provider expects (often "email").
  signupFieldName: 'email',

  // Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX). Leave empty to turn analytics off.
  // See brain/analytics.md for what's tracked.
  gaMeasurementId: '',

  nav: [
    { label: 'Read', href: '/read/' },
    { label: 'Watch', href: '/watch/' },
    { label: 'Gather', href: '/gather/' },
    { label: 'Host', href: '/host/' },
    { label: 'Your why', href: '/why/' },
    { label: 'About', href: '/about/' },
  ],
};

// The four themes every piece of content belongs to.
export const topics = {
  connect: {
    label: 'Connect',
    seoTitle: 'Connect: stories about reaching out and hard conversations',
    blurb: 'Walk into the next conversation expecting something good to come of it.',
  },
  relate: {
    label: 'Relate',
    seoTitle: 'Relate: seeing the best in people',
    blurb: "Listen for the best in someone's story before reaching for the worst.",
  },
  gather: {
    label: 'Gather',
    seoTitle: 'Gather: hosting, traditions and simple get-togethers',
    blurb: 'Open the door, set the table, and make room for moments worth keeping.',
  },
  'build-up': {
    label: 'Build up',
    seoTitle: 'Build up: encouraging the people around you',
    blurb: 'Say the encouraging thing out loud. Then help make it true.',
  },
} as const;

export type TopicId = keyof typeof topics;
