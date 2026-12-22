export const LINKS = {
  login: "https://my.pipzeflip.com/login",
  register: "https://my.pipzeflip.com/register",
  support: "support@pipzeflip.com",
};

export type NavItem = { href: string; label: string };

export const NAV: NavItem[] = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/rules", label: "Rules" },
  { href: "/loss-share", label: "Reward" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export const FOOTER_NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/rules", label: "Rules" },
  { href: "/loss-share", label: "Reward" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/risk-disclosure", label: "Risk" },
  { href: "/terms", label: "Terms" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/* ---------- Accounts (checked against pipzeflip.com, 2026-12-17) ---------- */

export type Account = { size: number; fee: number; rate: number };

export const ACCOUNTS: Account[] = [
  { size: 500, fee: 99, rate: 40 },
  { size: 1000, fee: 199, rate: 43 },
  { size: 1500, fee: 299, rate: 46 },
  { size: 2000, fee: 399, rate: 49 },
  { size: 2500, fee: 499, rate: 52 },
  { size: 3500, fee: 699, rate: 55 },
  { size: 5000, fee: 999, rate: 58 },
  { size: 10000, fee: 1999, rate: 61 },
];

/** Index of the $1,000 account, the default selection on the live site. */
export const DEFAULT_ACCOUNT = 1;

export const usd = (n: number) => `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
export const signedUsd = (n: number) => (n > 0 ? `+${usd(n)}` : usd(n));

export const rewardOf = (a: Account) => (a.size * a.rate) / 100;
export const lossTargetOf = (a: Account) => (a.size * 95) / 100;
export const netOf = (a: Account) => rewardOf(a) - a.fee;
export const feePctOf = (a: Account) => Math.round((a.fee * 1000) / a.size) / 10;

/* ---------- Home ---------- */

export const HERO = {
  kicker: "Simulated accounts · Mirrored trades",
  lead: "PipzeFlip accounts are simulated. Every trade you place is mirrored in reverse with our liquidity provider, so your loss is our gain. Reach the loss target and we pay you a reward. Stop short and nothing is paid.",
  primary: { href: "/pricing", label: "Choose an account" },
  secondary: { href: "/rules", label: "Read the rules first" },
};

export const CALCULATOR = {
  kicker: "Reward calculator",
  title: "What would you get?",
  sizeLabel: "Account size",
  resultLabel: "If you reach the 95% loss target, you get",
  rateLabel: "Reward rate (of account size)",
  feeLabel: "Fee (one-time, not refunded)",
  lossLabel: "Loss you must reach (95%)",
  note: "The reward is paid only when the full loss target is reached. A smaller loss pays nothing. If a profit limit is hit (3% daily or 5% total), the account closes with no reward. The fee is never refunded. Illustration only.",
};

export const KEY_FACTS = [
  { label: "Sizes", value: "$500 to $10k", text: "Eight simulated account sizes." },
  {
    label: "Fee",
    value: "~20%",
    text: "One-time fee, $1 under 20% of the size (for example $99 for $500). Not refundable.",
  },
  { label: "Limits", value: "3% / 5%", text: "Daily / total profit limit. Hitting either closes the account." },
  {
    label: "Reward",
    value: "40-61%",
    text: "Of the account size, paid as a reward when you reach the 95% loss target. The rate goes up 3 points with each larger account.",
  },
];

export const STEPS = [
  {
    title: "You choose a size and pay the fee",
    text: "Pick a simulated account from $500 to $10,000. The one-time fee is $1 under 20% of its size (for example $99 for $500) and is not refunded.",
  },
  {
    title: "You trade",
    text: "You trade the account on our platform. No real client money is traded.",
  },
  {
    title: "We flip your trades",
    text: "Every trade you place is mirrored in the opposite direction with our liquidity provider. When you lose, that position gains for us. When you win, it costs us.",
  },
  {
    title: "Reach the 95% loss target, get the reward",
    text: "When your closed trades have lost 95% of the account size, the account passes and closes. The reward is 40% of the size on the $500 account, rising 3 points with each larger size, up to 61% on $10,000. You do not need to request it: our team reviews the account, then pays it. A smaller loss pays nothing.",
  },
];

export const CTA = {
  title: "See every rule, then decide.",
  text: "The numbers are worked out for every account size. Check the reward page before you pay.",
  primary: { href: "/loss-share", label: "See the numbers" },
  secondary: { href: "/pricing", label: "Compare accounts" },
};

/* ---------- Account picker ---------- */

export const PICKER = {
  sizeLabel: "Account size",
  rulesKicker: "Rules",
  toggleLabel: "Show values as",
  asideKicker: "Your account",
  feeNote: "One-time fee. Not refundable.",
  buy: "Buy this account →",
  rewardLabel: "Reward at the loss target",
  rateLabel: "Reward rate",
  payWith: { label: "Pay with", value: "Bank transfer or USDT" },
  platform: { label: "Platform", value: "Trading Platform" },
  asideNote: "Simulated account. We mirror your trades in reverse with our liquidity provider and gain when you lose.",
};

export const RULE_GROUPS = {
  deal: "Pass & reward",
  limits: "Limits",
  time: "Time",
  money: "Account & payout",
};

export type RuleRow = {
  label: string;
  pct: string;
  usd: string;
  note: string;
  group: keyof typeof RULE_GROUPS;
  accent?: boolean;
};

export function rulesFor(a: Account): RuleRow[] {
  const same = (v: string) => ({ pct: v, usd: v });
  return [
    {
      label: "Account balance (simulated)",
      ...same(usd(a.size)),
      note: "Virtual balance. No real client money is traded.",
      group: "money",
    },
    { label: "One-time fee", pct: `${feePctOf(a)}%`, usd: usd(a.fee), note: "Not refundable, even after a breach.", group: "money" },
    {
      label: "Daily profit limit",
      pct: "3%",
      usd: usd((a.size * 3) / 100),
      note: "Of the equity at the start of the day, open trades included. Reaching it closes the account.",
      group: "limits",
    },
    {
      label: "Total profit limit",
      pct: "5%",
      usd: usd((a.size * 5) / 100),
      note: "Of the account size, measured up from the lowest equity the account has reached. Reaching it closes the account.",
      group: "limits",
    },
    { label: "Daily loss limit", ...same("None"), note: "You can lose the account in one day.", group: "limits" },
    { label: "Minimum trading days", ...same("1 day"), note: "A day on which you open or close a trade.", group: "time" },
    {
      label: "Minimum trade time",
      ...same("3 minutes"),
      note: "A loss closed sooner does not count toward the target.",
      group: "time",
    },
    {
      label: "Loss target",
      pct: "95% of size",
      usd: usd(lossTargetOf(a)),
      note: "Loss on closed trades that passes the account.",
      group: "deal",
    },
    {
      label: "Reward rate",
      ...same(`${a.rate}%`),
      note: "Share of the account size, paid when the target is reached.",
      group: "deal",
      accent: true,
    },
    {
      label: "Reward",
      pct: `${a.rate}% of size`,
      usd: usd(rewardOf(a)),
      note: "Paid once. A loss short of the target pays nothing.",
      group: "deal",
      accent: true,
    },
    { label: "Payout on trading profit", ...same("None"), note: "Profit is not paid out.", group: "money" },
    {
      label: "Reward paid",
      ...same("After review"),
      note: "Identity check (KYC) and a saved payout method are required.",
      group: "money",
    },
  ];
}

/* ---------- Inner pages ---------- */

export const HOW_IT_WORKS_PAGE = {
  kicker: "How it works",
  title: "How it works",
  intro: "Four steps. Nothing hidden.",
  noteLead: "Why PipzeFlip is called \u201CFlip\u201D:",
  noteText: "we flip your trade to the other side. That is how the reward is funded, and it is also why we gain when you lose.",
};

export const RULES = [
  { lead: "Account sizes.", text: "$500, $1,000, $1,500, $2,000, $2,500, $3,500, $5,000 or $10,000 virtual balance." },
  {
    lead: "Fee: $1 under 20% of the account size",
    text: ", charged once and never refunded, including after a breach. Example: $1,000 account = $199 fee.",
  },
  {
    lead: "Daily profit limit: 3%.",
    text: "If your equity rises 3% above its level at the start of the day (00:00 UTC), open trades included, the account is breached and closed.",
  },
  {
    lead: "Total profit limit: 5%.",
    text: "If your equity rises above the lowest point the account has reached by 5% of the account size, open trades included, the account is breached and closed. The limit moves down with your losses. Example: a $1,000 account that has fallen to $600 closes at $650.",
  },
  {
    lead: "Loss target: 95%.",
    text: "The account passes and closes when your closed trades have lost 95% of the account size. Close all open trades first. There is no daily loss limit.",
  },
  {
    lead: "Reward: 40% to 61% of the account size.",
    text: "$500 = 40%, $1,000 = 43%, $1,500 = 46%, $2,000 = 49%, $2,500 = 52%, $3,500 = 55%, $5,000 = 58%, $10,000 = 61%. It is paid once, and only when the full loss target is reached. A smaller loss pays nothing.",
  },
  {
    lead: "Minimum trade time: 3 minutes.",
    text: "A losing trade closed sooner still reduces your balance, but it does not count toward the loss target. If such trades lose more than about 5% of the account size, the target can no longer be reached.",
  },
  { lead: "Minimum trading days: 1.", text: "You can pass on your first trading day." },
  {
    lead: "Getting paid.",
    text: "The reward is added to your Rewards page by itself when the account passes. Your identity check (KYC) must be approved and a payout method saved. Our team then reviews the account and pays the reward.",
  },
  { lead: "No profit payout.", text: "Trading profit is not paid out. A profit-limit breach ends the account with no reward." },
  { lead: "Our side.", text: "We mirror your trades in reverse with our liquidity provider." },
];

export const REWARD_PAGE = {
  kicker: "Reward",
  title: "The reward, with real numbers",
  intro:
    "Lose 95% of the account size under the rules and the account passes. You are then paid a reward: a fixed share of the account size, from 40% on the $500 account to 61% on $10,000. Any loss short of 95% pays nothing. Net result = reward minus the fee.",
  exampleTitle: "Worked example: $1,000 account",
  exampleHead: ["What happens", "Reward (43%)", "Fee", "Net to you"],
  /** `loss` is the share of the $1,000 account lost, used only for the loss meter. */
  example: [
    { what: "Account breached by a profit limit", reward: "$0", fee: "$199", net: "-$199", loss: null },
    { what: "You lose $500 and stop", reward: "$0", fee: "$199", net: "-$199", loss: 50 },
    { what: "You lose $940 and stop", reward: "$0", fee: "$199", net: "-$199", loss: 94 },
    { what: "You reach the target: $950 lost", reward: "$430", fee: "$199", net: "+$231", loss: 95 },
  ],
  tableTitle: "All account sizes",
  tableHead: ["Account", "Fee", "Loss target (95%)", "Reward rate", "Reward", "Net after fee"],
  note: "The reward does not grow with a bigger loss and does not shrink to a part payment. It is the full amount at the target, or nothing.",
};

export const PRICING_PAGE = {
  kicker: "Pricing",
  title: "Choose your account",
  intro: "Pick a size to see its rules and fee. The fee is $1 under 20% of the account size, paid once, not refundable.",
};

export const HOME_ACCOUNTS = {
  kicker: "Accounts",
  title: "Choose your account.",
  intro: "Same rules on every size. Only the numbers scale.",
};

export const FAQ = [
  {
    q: "Is this a funded trader program?",
    a: "No. The account is simulated. You are not trading our money and you do not receive trading profits.",
  },
  {
    q: "Do you really trade against me?",
    a: "Yes. We mirror your trades in reverse with our liquidity provider. That is how we pay for the reward.",
  },
  {
    q: "How much is the fee?",
    a: "$1 under 20% of the account size, once. A $500 account costs $99, a $1,000 account costs $199, a $10,000 account costs $1,999.",
  },
  {
    q: "Can I lose money?",
    a: "Yes. The fee is never refunded. If you do not reach the 95% loss target, or a profit limit closes the account first, you get nothing back.",
  },
  {
    q: "What if I make a profit?",
    a: "A 3% rise in a day, or a rise of 5% of the account size above your lowest point, closes the account. Trading profit is not paid out.",
  },
  {
    q: "What if I lose only part of the account?",
    a: "Nothing is paid. The reward is paid only when your counted loss reaches 95% of the account size.",
  },
  {
    q: "Do all losing trades count?",
    a: "Only trades held for at least 3 minutes. A losing trade closed sooner reduces your balance but does not count toward the target.",
  },
  {
    q: "When is the reward paid?",
    a: "It is added to your Rewards page when the account passes. Once your identity check (KYC) is approved and a payout method is saved, our team reviews it and pays it to that method.",
  },
  { q: "Is it available in my country?", a: "Not everywhere. Check local rules before buying." },
];

export const ABOUT = {
  kicker: "About",
  title: "About PipzeFlip",
  paragraphs: [
    "PipzeFlip sells simulated trading accounts that pay a reward when you reach a loss target. We are open about the model: we take the other side of your trades and pay the reward from what we earn.",
    "PipzeFlip is a Pipze group company. Pipze is a forex and CFD broker brand.",
    "Operating entity: PipzeFlip Limited, United Kingdom.",
  ],
};

export const RISK = {
  kicker: "Risk",
  title: "Risk disclosure",
  paragraphs: [
    "PipzeFlip accounts are simulated. No real client money is traded and no trading profit is paid.",
    "We have a conflict of interest: we mirror your trades in reverse, so we gain when you lose.",
    "The fee ($1 under 20% of the account size) is not refundable. The reward (40% to 61% of the account size) is paid only if the full 95% loss target is reached. If you stop short of it, you lose the whole fee.",
    "Reaching a profit limit closes the account with no reward.",
    "This is not investment advice, not a funded-trader program and not a guarantee of any result.",
    "Only buy if you accept these terms and it is lawful where you live.",
  ],
};

export const TERMS = {
  kicker: "Terms",
  title: "Terms summary",
  intro: "Plain-words summary.",
  items: [
    "One account = one payment ($1 under 20% of the account size) = one virtual balance of that size.",
    "The account closes on a 3% daily or 5% total profit breach, or when the 95% loss target is reached.",
    "Reward = 40% to 61% of the account size (rate by account size, see Rules), paid once, only when the full loss target is reached, after KYC and a review by our team.",
    "Losing trades closed within 3 minutes do not count toward the loss target.",
    "No refunds of the fee.",
    "Abuse, multiple accounts to get around the rules, or false information can void the reward.",
    "Operating entity: PipzeFlip Limited, a company based in the United Kingdom. Governing law and jurisdiction: United Kingdom.",
  ],
};

export const CONTACT = {
  kicker: "Contact",
  title: "Contact",
  hours: "24/7",
  complaintsNote: "(write \u201CComplaint\u201D in the subject)",
  company: "PipzeFlip Limited, United Kingdom.",
};

export const RISK_NOTICE =
  "PipzeFlip accounts are simulated. We mirror your trades in reverse with our liquidity provider and gain when you lose. The fee ($1 under 20% of the account size) is not refundable. The reward is paid only if you reach the full 95% loss target; a smaller loss pays nothing. Trading profit is not paid. Not a funded-trader program, not investment advice, no guaranteed result.";
