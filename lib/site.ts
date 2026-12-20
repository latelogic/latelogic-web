/**
 * Brand, links and SEO settings. Everything brand-specific lives here so the
 * page can be re-skinned without touching the section components.
 *
 * Brand copy follows latelogic.com (lowercase "latelogic", "late. but worth the
 * wait", "Good things take time."). There is no public latelogic contact email
 * yet, so the footer links to LinkedIn instead; set `email` to show one.
 */
export const site = {
  name: "latelogic",
  domain: "https://latelogic.com",
  title: "latelogic - late. but worth the wait",
  description: "latelogic is the product studio behind Flightpoints, Roompoints and SeatMap, apps for travellers who use points.",
  /** Optional contact address for the footer, e.g. "hello@latelogic.com". Empty hides it. */
  email: "" as string,
  /** Footer sign-off, as on latelogic.com. */
  signoff: "Good things take time.",
  /** Used only by the hidden bento grid's download button. */
  downloadUrl: "#",
  downloadLabel: "Download on TestFlight",
  footer: {
    products: [
      { label: "Flightpoints", href: "https://flightpoints.com" },
      { label: "Roompoints", href: "https://roompoints.com" },
      { label: "SeatMap", href: "https://seatmap.live" },
    ],
    company: [
      { label: "Careers", href: "/careers" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/latelogic" },
    ],
  },
} as const;
