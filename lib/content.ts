/**
 * Page copy and data for every section. PLACEHOLDER copy and images from the
 * reference design; swap the text here and the files in /public/images.
 */

export type Magnet = {
  name: string;
  /** file name in /public/images/magnets */
  icon: string;
  /** brand colour of the magnet */
  color: string;
  description: string;
};

const magnet = (name: string, color: string, description: string): Magnet => ({
  name,
  icon: `/images/magnets/${name.toLowerCase().replace(/\s+/g, "-")}.webp`,
  color,
  description,
});

export const magnets = {
  todo: magnet("Todo List", "#ffb5ef", "Collaborative task tracking."),
  trivia: magnet("Trivia", "#2f6df2", "Challenge your friends on any topic."),
  lexico: magnet("Lexico", "#61d390", "Competitive wordle style game"),
  album: magnet("Album", "#ffccf4", "Group occasion? Share your memories in one spot."),
  poll: magnet("Poll", "#c2cbdd", "Make group decisions effortlessly."),
  pet: magnet("Pet", "#5697f8", "A virtual pet to take care of."),
  ascend: magnet("Ascend", "#f6ca45", "Tilt and tap your way to the top!"),
  location: magnet("Live Location", "#67d7a0", "Check in on friends, pin shared locations."),
  note: magnet("Note", "#f6c944", "Easily keep track of notes, ideas and plans."),
  grid: magnet("Grid Master", "#f6ca45", "A classic game of strategy."),
  doodle: magnet("Doodle", "#f6ca45", "Draw pictures to your friends!"),
} satisfies Record<string, Magnet>;

/** The two auto-scrolling rows in the "Interactive magnets" card. */
export const marqueeRows: Magnet[][] = [
  [magnets.todo, magnets.trivia, magnets.lexico, magnets.album, magnets.poll],
  [magnets.ascend, magnets.location, magnets.note, magnets.grid, magnets.doodle, magnets.pet],
];

/** Hero: the sloth's attitude, the apps' speed. Line two is set in brand blue.
 *  Earlier options: ["Good things", "take time"], ["late.", "but worth the wait"]. */
export const hero = {
  lines: ["We nap.", "Apps snap."],
  /** Two lines, broken after the colon. */
  tagline: ["A chill little studio making fast travel apps:", "Flightpoints, Roompoints and SeatMap."],
  primary: { label: "See our products", href: "#products" },
  secondary: { label: "We're hiring", href: "/careers" },
};

export const bento = {
  /** "\n" marks a forced line break (rendered with whitespace-pre-line). */
  magnets: { title: "Interactive\nmagnets\nwith friends" },
  audio: {
    title: "Live audio with a tap",
    body: "Level up your chats with instant real time live audio! Think super-powered walkie-talkie.",
  },
  fun: { title: "A new way to have fun" },
  loop: {
    title: "Stay in the loop!",
    body: "We notify you for things that matter! No more reading through chat threads, catch up with a glance with AI powered summarisation.",
  },
  cta: { title: "Have Fun!", body: "Get the app, invite friends, have fun!" },
};

export const notifications = [
  { title: "Task completed!", body: "Alex marked 'Clean kitchen' as done", icon: "/images/magnets/todo-list.webp" },
  { title: "New memory!", body: "Sarah shared a photo in 'Camping'", icon: "/images/magnets/album.webp" },
  { title: "Pet is hatching!", body: "Pete added Waffle and it's hatching", icon: "/images/magnets/pet.webp" },
  { title: "New high score!", body: "Tom reached 97k on Ascend", icon: "/images/magnets/ascend.webp" },
];

export type Feature = {
  title: string;
  body: string;
  points: string[];
  image: string;
  imageAlt: string;
  /** product site, shown as a link under the list */
  link: { href: string; label: string };
  /** heading colour, list text colour, tick colour */
  colors: { title: string; point: string; tick: string };
  /** card petals: pale base and the stronger band (keep in sync with render-cards.mjs) */
  card: { light: string; ring: string };
  reversed?: boolean;
};

/**
 * One row per product. Copy is taken from each product's own site. `image` is the
 * transparent phone + sticker layer rendered by design/products/render-cards.mjs;
 * the petals behind it are drawn and animated live by components/ui/ProductCard.tsx.
 */
export const features: Feature[] = [
  {
    title: "Fastest award flight search",
    body: "No more checking airlines one by one. Flightpoints finds premium award seats in seconds, compares miles across 25+ programs and alerts you before the seats are gone.",
    points: ["One Search, 25+ Programs", "Instant Live Results", "Never Miss Award Seats"],
    image: "/images/features/flightpoints-fg.webp",
    imageAlt: "Flightpoints on an iPhone: the award flight search with an Award Seat Found alert for LAX to JFK",
    link: { href: "https://flightpoints.com/", label: "flightpoints.com" },
    colors: { title: "#2f62f5", point: "#1f45b5", tick: "#c3d4ff" },
    card: { light: "#d6e3ff", ring: "#4f7dff" },
  },
  {
    title: "Find your award stay",
    body: "Compare hotel reward prices, calculate cents per point and find the best-value stays across Marriott, Hilton, Hyatt and IHG, so your points go further.",
    points: ["Hotel Alerts", "Real-Time CPP", "Award Calendar"],
    image: "/images/features/roompoints-fg.webp",
    imageAlt: "Roompoints on an iPhone: the award stay search with a hotel card priced in points",
    link: { href: "https://roompoints.com/", label: "roompoints.com" },
    colors: { title: "#f2484e", point: "#a8262b", tick: "#ffc2c4" },
    card: { light: "#ffdfe0", ring: "#ff6f74" },
    reversed: true,
  },
  {
    title: "Find your seat before you fly",
    body: "Type a flight number and see your seat map drawn to scale, with every seat rated for legroom, width and recline, and the open ones shown live.",
    points: ["Live Seat Maps", "Every Airline, One Search", "AI Picks Your Best Seat"],
    image: "/images/features/seatmap-fg.webp",
    imageAlt: "SeatMap on an iPhone: the United 1 seat map with a live open-seats card",
    link: { href: "https://seatmap.live/", label: "seatmap.live" },
    colors: { title: "#e8a100", point: "#9a5f00", tick: "#ffe0a0" },
    card: { light: "#ffe9b8", ring: "#ffb429" },
  },
];

/** PLACEHOLDER answers: the reference page loads its answers on demand. */
/**
 * FAQ for latelogic and its three products. Product facts come from each product's own
 * site (Flightpoints: 25+ award programs, live results, alerts; Roompoints: hotel alerts,
 * real-time CPP, award calendar; SeatMap: live seat maps, every airline, AI seat pick).
 */
export const faqs = [
  {
    q: "What is latelogic?",
    a: "latelogic is a product studio. We build and run our own apps for travellers who use points: Flightpoints, Roompoints and SeatMap.",
  },
  {
    q: "What does Flightpoints do?",
    a: "Flightpoints searches award seats across 25+ airline programs at once and shows live results, so you can compare miles in seconds. Track a route and it alerts you when a seat opens.",
  },
  {
    q: "What is Roompoints?",
    a: "Roompoints helps you find hotel stays you can book with points. It has hotel alerts, real-time cents-per-point values and an award calendar to spot the best nights.",
  },
  {
    q: "What is SeatMap?",
    a: "SeatMap shows live seat maps for every airline in one search. Its AI pick suggests the best seat for your flight before you choose.",
  },
  {
    q: "Why “late. but worth the wait”?",
    a: "We would rather ship late than ship half done. We take it slow, get the details right, and keep improving each app after launch.",
  },
  {
    q: "How do I get in touch, or join the team?",
    a: "For help with an app, contact its support team from that app's website. To work with us, see the open roles on our careers page, or follow latelogic on LinkedIn.",
  },
];
