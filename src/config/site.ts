export interface SiteConfig {
  name: string;
  legalName: string;
  abn: string;
  abnUrl: string;
  domain: string;
  tagline: string;
  description: string;
  contact: {
    email: string;
    ordersEmail: string;
    wholesaleEmail: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    location: string;
    suburb: string;
    state: string;
    postcode: string;
    country: string;
  };
  rules: {
    minOrder: number;
    freeShippingThreshold: number;
    standardShippingFee: number;
    expressShippingFee: number;
    cryptoDiscountPercent: number;
    defaultCouponCode: string;
    defaultCouponDiscountPercent: number;
  };
  currency: {
    code: string;
    symbol: string;
    locale: string;
  };
  paymentMethods: Array<{
    id: string;
    label: string;
    description: string;
    discountPercent?: number;
    type: 'crypto' | 'payid' | 'bank_transfer';
  }>;
  reply: {
    brand: {
      primary: string;
      primaryLight: string;
      headerDark: string;
      darkBg: string;
      accentGold: string;
    };
    orderPrefix: string;
    headerTagline: string;
    dispatchLogisticsLine: string;
    paymentMethodsDetail: Record<
      string,
      {
        label: string;
        opening: string;
        closing: string;
        placeholderDetail: string;
      }
    >;
  };
  rbaCompliance: {
    authority: string;
    legislation: string;
    scaleRule: string;
    requiredMarking: string;
    prohibitedFeatures: string[];
    disclaimer: string;
  };
  meta: {
    gscVerification: string;
    bingCode: string;
    indexNowKey: string;
  };
}

export const SITE: SiteConfig = {
  name: "Australia Prop Money",
  legalName: "PROP SHOP PTY LTD",
  abn: "31 698 005 293",
  abnUrl: "https://abr.business.gov.au/ABN/View?abn=31698005293",
  domain: "australiapropmoney.com.au",
  tagline: "Realistic Cinematic Prop Banknotes for TV, Film, Theatre & Media",
  description: "Official Australian film and theatrical prop banknotes by PROP SHOP PTY LTD. 100% compliant with Reserve Bank of Australia (RBA) regulations and the Crimes (Currency) Act 1981.",
  contact: {
    email: "contact@australiapropmoney.com.au",
    ordersEmail: "orders@australiapropmoney.com.au",
    wholesaleEmail: "wholesale@australiapropmoney.com.au",
    phone: "0489989442",
    phoneDisplay: "0489 989 442",
    whatsapp: "61489989442",
    whatsappDisplay: "+61 489 989 442",
    location: "GEELONG NORTH, VIC, Australia 3215",
    suburb: "Geelong North",
    state: "VIC",
    postcode: "3215",
    country: "Australia",
  },
  rules: {
    minOrder: 200,
    freeShippingThreshold: 1000,
    standardShippingFee: 15,
    expressShippingFee: 25,
    cryptoDiscountPercent: 10,
    defaultCouponCode: "Newbie",
    defaultCouponDiscountPercent: 5,
  },
  currency: {
    code: "AUD",
    symbol: "$",
    locale: "en-AU",
  },
  paymentMethods: [
    {
      id: "crypto",
      label: "Cryptocurrency (BTC, USDT, ETH, BNB, SOL)",
      description: "10% automatic instant discount applied at checkout. Fast and discreet.",
      discountPercent: 10,
      type: "crypto",
    },
    {
      id: "payid",
      label: "PayID",
      description: "Instant Australian bank-to-bank transfer using mobile or email PayID.",
      type: "payid",
    },
    {
      id: "bank_transfer",
      label: "Direct Bank Transfer (EFT / Osko)",
      description: "Traditional Australian BSB and Account Number deposit.",
      type: "bank_transfer",
    },
  ],
  reply: {
    brand: {
      primary: "#1d4ed8", // Logo royal blue (matching flag & outer ring)
      primaryLight: "#3b82f6",
      headerDark: "#070f1e", // Logo deep navy background
      darkBg: "#0b1329",
      accentGold: "#f59e0b", // Logo currency gold accent
    },
    orderPrefix: "APM-",
    headerTagline: "Official Cinematic Prop Supply · Geelong North, VIC",
    dispatchLogisticsLine: "Dispatched securely via Australia Post Express or StarTrack Courier with signature and tracking.",
    paymentMethodsDetail: {
      crypto: {
        label: "Cryptocurrency (10% Discount Applied)",
        opening: "Here are the payment details for your order via cryptocurrency (10% discount included):",
        closing: "Please send the exact crypto amount and reply with your transaction hash or screenshot so our dispatch team can immediately queue your order.",
        placeholderDetail: "Network: TRC20 / ERC20 / Solana\nUSDT Address: Txxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\nBTC Address: 1xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\nSOL Address: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      },
      payid: {
        label: "PayID Transfer",
        opening: "Here are our official PayID payment details for your prop order:",
        closing: "Please include your Order Reference in the payment description and send a receipt screenshot once transferred.",
        placeholderDetail: "PayID (Mobile): 0489989442\nRegistered Name: PROP SHOP PTY LTD\nReference: APM-XXXX",
      },
      bank_transfer: {
        label: "Australian Bank Transfer (BSB / Account)",
        opening: "Here are the EFT bank details for direct deposit to our business account:",
        closing: "Osko transfers clear near instantly. Please include your Order Reference so our warehouse can pack and dispatch right away.",
        placeholderDetail: "Account Name: PROP SHOP PTY LTD\nBank: Commonwealth Bank of Australia\nBSB: 063-000\nAccount Number: 1234 5678\nReference: APM-XXXX",
      },
    },
  },
  rbaCompliance: {
    authority: "Reserve Bank of Australia (RBA)",
    legislation: "Crimes (Currency) Act 1981 (Cth)",
    scaleRule: "All banknotes are scaled strictly to less than 75% of genuine length and width (or greater than 150%).",
    requiredMarking: "Prominent high-contrast 'NOT LEGAL TENDER' and 'FOR MOTION PICTURE USE ONLY' printed on all notes.",
    prohibitedFeatures: [
      "No clear transparent polymer windows",
      "No Optically Variable Device (OVD) or holographic patches",
      "No microprinting matching genuine Australian currency",
      "Matte non-polymer paper substrate with non-genuine serial numbers",
    ],
    disclaimer: "Australia Prop Money manufactures realistic replica currency strictly intended for motion picture, television, theatrical, training, and artistic media productions. These items are NOT legal tender and cannot be used in commercial transactions. Knowingly attempting to pass prop money as genuine currency is a federal criminal offense under the Crimes (Currency) Act 1981.",
  },
  meta: {
    gscVerification: "pending",
    bingCode: "pending",
    indexNowKey: "apm-indexnow-key-2026",
  },
};
