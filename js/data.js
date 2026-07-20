// Eshan Tax Services — service ledger data
// Prices are indicative Pakistan-market starting rates; final quotes are
// confirmed per case over WhatsApp, never fixed in the abstract.

const WHATSAPP_NUMBER = "923456633325"; // 0345-6633325 in international format

const SERVICES = [
  {
    code: "TX-01",
    slug: "salaried-tax-filing",
    icon: "docCheck",
    title: "Salaried Individual Tax Return",
    short: "Annual return filing for salaried employees, handled end-to-end on IRIS.",
    price: "Starting from PKR 3,000",
    turnaround: "24–48 hours",
    audience:
      "Salaried employees with one employer or several withholding sources — first-time filers and renewals alike.",
    included: [
      "IRIS return preparation & submission",
      "Wealth statement & reconciliation",
      "Salary withholding tax reconciliation",
      "Active Taxpayer List (ATL) activation",
      "Filing acknowledgment & FBR receipt",
    ],
    documents: [
      "CNIC copy",
      "Salary certificate or payslips for the tax year",
      "Bank statement, if requested",
      "Details of any other income — rent, profit, freelance",
    ],
  },
  {
    code: "TX-02",
    slug: "business-tax-filing",
    icon: "briefcase",
    title: "Business & Sole Proprietor Return",
    short: "Return filing for shopkeepers, traders, freelancers and sole proprietors.",
    price: "Starting from PKR 5,000",
    turnaround: "2–4 working days",
    audience:
      "Sole proprietors, small traders, freelancers and anyone with business or mixed income streams.",
    included: [
      "Business income computation",
      "Expense & deduction review",
      "Wealth statement reconciliation",
      "IRIS return preparation & filing",
      "ATL status confirmation",
    ],
    documents: [
      "CNIC copy",
      "Bank statements for the tax year",
      "Purchase / sales record or invoices",
      "Rent or utility bill for business premises",
    ],
  },
  {
    code: "TX-03",
    slug: "ntn-registration",
    icon: "idBadge",
    title: "NTN Registration",
    short: "First-time National Tax Number registration and FBR profile setup.",
    price: "Starting from PKR 1,500",
    turnaround: "Same day, in most cases",
    audience:
      "First-time filers who don't have an NTN yet — salaried, business, or freelance.",
    included: [
      "FBR e-enrolment",
      "NTN certificate issuance",
      "IRIS profile setup",
      "Guidance on your first filing",
    ],
    documents: [
      "CNIC copy",
      "Active mobile number & email",
      "Employer or business details",
    ],
  },
  {
    code: "TX-04",
    slug: "sales-tax-registration",
    icon: "receipt",
    title: "Sales Tax Registration (STRN)",
    short: "Sales tax registration and monthly filing for registered businesses.",
    price: "Starting from PKR 8,000",
    turnaround: "3–7 working days to register",
    audience:
      "Businesses crossing the sales tax threshold, or needing an STRN for vendor and supply-chain requirements.",
    included: [
      "STRN registration on IRIS",
      "Business activity & premises verification support",
      "Monthly sales tax return filing, billed separately",
      "Input / output tax reconciliation",
    ],
    documents: [
      "CNIC & NTN",
      "Business bank account details",
      "Premises proof — rent agreement or ownership",
      "Utility bill of the business premises",
    ],
  },
  {
    code: "TX-05",
    slug: "company-tax-return",
    icon: "building",
    title: "Company & AOP Tax Return",
    short: "Corporate filing for private limited companies and AOPs, including audited accounts.",
    price: "Starting from PKR 15,000",
    turnaround: "5–10 working days",
    audience:
      "Private limited companies, AOPs and partnerships that need statutory return filing.",
    included: [
      "Financial statement review",
      "Tax computation under the Income Tax Ordinance",
      "Audit coordination",
      "IRIS corporate return filing",
      "Director / partner wealth reconciliation support",
    ],
    documents: [
      "Audited or draft financial statements",
      "Bank statements",
      "Previous year's return, if available",
      "Company or AOP registration documents",
    ],
  },
  {
    code: "TX-06",
    slug: "fbr-notice-response",
    icon: "shield",
    title: "FBR Notice & Audit Response",
    short: "A timely, well-documented reply to a notice — before the deadline it carries.",
    price: "Starting from PKR 5,000",
    turnaround: "24–72 hours, depending on notice type",
    audience:
      "Anyone who has received a notice under the Income Tax Ordinance and needs a proper response on record.",
    included: [
      "Notice review & risk assessment",
      "Supporting document compilation",
      "Drafted reply filed on IRIS",
      "Follow-up through to closure, where possible",
    ],
    documents: [
      "Copy of the FBR notice",
      "CNIC & NTN",
      "Relevant bank statements or records",
      "Previously filed returns, if any",
    ],
  },
  {
    code: "TX-07",
    slug: "refund-wealth",
    icon: "chart",
    title: "Tax Refund & Wealth Reconciliation",
    short: "Recovering withheld tax you're owed, and squaring your wealth statement year to year.",
    price: "Starting from PKR 4,000",
    turnaround: "Filed in 2–3 days; refund timing depends on FBR",
    audience:
      "Filers whose withholding tax exceeds their actual liability, or whose wealth statement needs reconciling.",
    included: [
      "Withholding tax credit review",
      "Refund application on IRIS",
      "Wealth statement reconciliation",
      "Plain-language explanation of the reconciled figures",
    ],
    documents: [
      "Prior year return & wealth statement",
      "Bank statements",
      "Withholding tax certificates",
      "Details of assets bought or sold in the year",
    ],
  },
  {
    code: "TX-08",
    slug: "backdated-filing",
    icon: "calendar",
    title: "Multi-Year & Backdated Filing",
    short: "Catching up on unfiled years and getting your ATL status current again.",
    price: "Custom quote after a free review",
    turnaround: "Varies with the number of years",
    audience:
      "Anyone who has missed one or more filing years and needs to become an active filer again.",
    included: [
      "Review of every pending year",
      "Year-by-year return preparation",
      "Wealth reconciliation across years",
      "ATL activation once filed",
    ],
    documents: [
      "CNIC copy",
      "Income records for each pending year",
      "Bank statements for each pending year",
      "Any prior FBR correspondence",
    ],
  },
];

function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
