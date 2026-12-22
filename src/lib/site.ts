export const PRODUCT_CATEGORIES = ["All", "Pets", "Home", "Garden"] as const;

export const siteConfig = {
  name: "Emma in Eden",
  tagline: "You'll find all the products from my videos here.",
  affiliateNote:
    "These are affiliate links, so I may earn a commission if you buy through them.",
  footerDisclosure:
    "As an Amazon Associate I earn from qualifying purchases. Other links may also pay me a commission, at no extra cost to you.",
  copyrightYear: 2026, // Change to 2027 if launching in January
  profilePhotoSrc: "", // Slot: add profile photo path under /public
  email: "", // Slot: add email address (e.g. "hello@emmaineden.com")
  tiktokUrl: "https://www.tiktok.com/@emma.ineden", // Change to @emma.in.eden in mid-January
  instagramUrl: "", // Slot: add Instagram URL
} as const;
