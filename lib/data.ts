export interface ReceiptCardData {
  id: string;
  headline: string;
  body: string;
  category: string;
  amount: number;
  merchant?: string;
  date: string;
  source: string;
  tags: string[];
}

export const receiptCards: ReceiptCardData[] = [
  {
    id: "1",
    headline: "Weekly grocery run at Trader Joe's",
    body: "Auto-captured $45.67 from receipt photo. Categorized under Food. No manual entry needed.",
    category: "Food",
    amount: 45.67,
    merchant: "Trader Joe's",
    date: "2025-06-10",
    source: "Receipt photo — extracted via OCR",
    tags: ["grocery", "weekly"]
  },
  {
    id: "2",
    headline: "Monthly subway pass renewal",
    body: "$127.00 deducted for unlimited MetroCard. Subscription category updated.",
    category: "Transport",
    amount: 127.0,
    merchant: "MTA",
    date: "2025-06-01",
    source: "MTA auto-payment confirmation email",
    tags: ["subscription", "commute"]
  },
  {
    id: "3",
    headline: "Netflix monthly charge",
    body: "$15.99 standard plan. Categorized under Subscriptions. Matched previous expense pattern.",
    category: "Subscriptions",
    amount: 15.99,
    merchant: "Netflix",
    date: "2025-06-05",
    source: "Receipt scan from email",
    tags: ["entertainment", "recurring"]
  },
  {
    id: "4",
    headline: "Coffee shop receipt — daily habit",
    body: "$4.50 at Blue Bottle Coffee. Added to Food category. This is the 3rd time this week.",
    category: "Food",
    amount: 4.5,
    merchant: "Blue Bottle Coffee",
    date: "2025-06-12",
    source: "Receipt photo — manually confirmed",
    tags: ["coffee", "daily"]
  },
  {
    id: "5",
    headline: "Uber ride to campus",
    body: "$12.34 for a 15-min trip. Categorized under Transport. Budget alert: weekly transport limit nearing.",
    category: "Transport",
    amount: 12.34,
    merchant: "Uber",
    date: "2025-06-11",
    source: "Receipt from Uber app",
    tags: ["ride", "alert"]
  },
  {
    id: "6",
    headline: "Amazon Prime monthly renewal",
    body: "$14.99 charged. Subscription auto-detected. Budget check: within monthly cap.",
    category: "Subscriptions",
    amount: 14.99,
    merchant: "Amazon",
    date: "2025-06-03",
    source: "Amazon invoice email",
    tags: ["shopping", "recurring"]
  },
  {
    id: "7",
    headline: "Pizza delivery receipt",
    body: "$22.50 from Domino's. Categorized under Food. Splurge alert: over $20.",
    category: "Food",
    amount: 22.5,
    merchant: "Domino's",
    date: "2025-06-13",
    source: "Receipt photo — OCR extracted",
    tags: ["delivery", "splurge"]
  },
  {
    id: "8",
    headline: "Weekly budget summary — alert",
    body: "Total spending this week: $245. Exceeding $200 weekly budget by $45. Consider cutting back on transport.",
    category: "Budget",
    amount: 245.0,
    merchant: undefined,
    date: "2025-06-14",
    source: "App budget tracker — weekly report",
    tags: ["alert", "overspend"]
  },
  {
    id: "9",
    headline: "Gas station fill-up",
    body: "$38.50 at Shell. Categorized under Transport. Receipt photo automatically rotated and processed.",
    category: "Transport",
    amount: 38.5,
    merchant: "Shell",
    date: "2025-06-09",
    source: "Receipt photo — auto-rotated",
    tags: ["gas", "weekly"]
  },
  {
    id: "10",
    headline: "Spotify student plan renewal",
    body: "$5.99 charged. Subscription detected from receipt scan. No action needed.",
    category: "Subscriptions",
    amount: 5.99,
    merchant: "Spotify",
    date: "2025-06-04",
    source: "Receipt scan from email",
    tags: ["music", "recurring"]
  }
];
// recheck this
// not sure why
// nudge
