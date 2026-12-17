export const MERCHANT = {
  name: "Nike",
  legalName: "Nike, Inc.",
  email: "admin@hifipay.com",
};

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "home" },
  { label: "Balances", href: "/balances", icon: "wallet" },
  { label: "Customers", href: "/customers", icon: "users" },
  { label: "Payments", href: "/dashboard/payments", icon: "card" },
  { label: "Payouts", href: "/payouts", icon: "payout" },
  { label: "My Account", href: "/account", icon: "user" },
];

export const DEMO_USER = {
  email: "admin@hifipay.com",
  password: "Hifi@1234",
  mfaCode: "123456",
};
export const BALANCE = {
  available: "$42,180.22",
  onTheWay: "$8,420.00",
  estimatedPayout: "$12,500.00",
  incoming: "$18,930.00",
  outgoing: "$6,430.00",
};

export const PAYOUTS = [
  { id: "po_1001", date: "Dec 28, 2023", status: "Paid", amount: "$12,500.00", bank: "•••• 4242", method: "ACH", arrival: "Dec 30, 2023", fee: "$12.50", net: "$12,487.50" },
  { id: "po_1002", date: "Dec 21, 2023", status: "Paid", amount: "$9,200.00", bank: "•••• 4242", method: "ACH", arrival: "Dec 23, 2023", fee: "$9.20", net: "$9,190.80" },
  { id: "po_1003", date: "Dec 14, 2023", status: "In transit", amount: "$7,840.00", bank: "•••• 4242", method: "ACH", arrival: "Dec 16, 2023", fee: "$7.84", net: "$7,832.16" },
  { id: "po_1004", date: "Dec 07, 2023", status: "Paid", amount: "$11,120.00", bank: "•••• 1881", method: "ACH", arrival: "Dec 09, 2023", fee: "$11.12", net: "$11,108.88" },
];

export const CUSTOMERS = [
  { id: "cu_1001", name: "Jordan Mills", email: "jordan.mills@example.com", location: "New York, US", created: "Nov 10, 2023", status: "Active", total: "$1,240.13", method: "Email", risk: "Low" },
  { id: "cu_1002", name: "Alex Chen", email: "alex.chen@example.com", location: "San Francisco, US", created: "Oct 02, 2023", status: "Active", total: "$2,812.00", method: "Coinbase", risk: "Low" },
  { id: "cu_1003", name: "Samira Patel", email: "samira.patel@example.com", location: "Austin, US", created: "Sep 18, 2023", status: "Active", total: "$640.50", method: "Metamask", risk: "Medium" },
  { id: "cu_1004", name: "Casey Brooks", email: "casey.brooks@example.com", location: "Chicago, US", created: "Aug 05, 2023", status: "Active", total: "$3,190.25", method: "WalletConnect", risk: "Low" },
];
