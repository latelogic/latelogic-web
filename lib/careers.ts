/**
 * Copy for /careers, styled like the landing page: a centred hero with the two sloth mascots,
 * then the open roles as pastel cards (same palette as the bento cards), then a "don't see your
 * role" card.
 *
 * PLACEHOLDER: the roles, hooks and intro are drafts written for Latelogic, and every apply link
 * is "#". Confirm the open roles and set each `href` (a job page or mailto:) before publishing.
 */
export type RoleArt = {
  /** Sloth image, tinted to the card's colours (design/careers/tint-sloths.py). */
  src: string;
  /** Small badge on the mascot that hints at the job. */
  badge: "code" | "pencil" | "layout";
};

export type Role = {
  team: string;
  title: string;
  hook: string;
  href: string;
  art: RoleArt;
  /** Card background, heading/link colour, and the badge colour. */
  colors: { bg: string; title: string; accent: string };
  /** Kept in the list but not shown on the page. */
  hidden?: boolean;
};

export const careers = {
  intro: {
    kicker: "Careers",
    lines: ["Come build", "with us"] as const,
    body: "We build Flightpoints, Roompoints and SeatMap, tools that help travellers find award flights, hotel stays on points and the right seat.",
    cta: "See open roles",
  },
  rolesTitle: "Open roles",
  roles: [
    {
      team: "Engineering",
      title: "Software Engineer",
      hook: "Love making slow things fast?",
      href: "#",
      art: { src: "/images/careers/sloth-blue.webp", badge: "code" },
      colors: { bg: "#d6e3ff", title: "#1f45b5", accent: "#2f62f5" },
    },
    {
      team: "Product",
      title: "Junior Designer",
      hook: "Always sketching something?",
      href: "#",
      art: { src: "/images/hero/mascot-right.webp", badge: "pencil" },
      colors: { bg: "#fff2d7", title: "#7a5400", accent: "#e8a100" },
      hidden: true,
    },
    {
      team: "Product",
      title: "UI/UX Designer",
      hook: "Want to design the best award travel apps?",
      href: "#",
      art: { src: "/images/careers/sloth-pink.webp", badge: "layout" },
      colors: { bg: "#ffe0f8", title: "#cc009e", accent: "#e0249f" },
      hidden: true,
    },
  ] satisfies Role[],
  cta: {
    title: "Don't see your role?",
    body: "Tell us what you'd like to build and send a link to your work.",
    label: "Get in touch",
    href: "#",
  },
};
