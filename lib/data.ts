export const NAME = "Jones Dream Home Renovations";
export const PHONE = "(865) 315-7819";
export const TEL = "tel:+18653157819";
export const HOURS = "Mon to Fri, 7:30 AM to 5 PM";
export const RATING = "4.5";
export const REVIEW_COUNT = 32;
/** The company's own Google listing. */
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Jones%20Dream%20Home%20Renovations%2C%20LLC&query_place_id=ChIJiS_tzxYhXIgRA6acEiYLhlg";
/** The listing has no street address, so the map shows the town. */
export const MAP_EMBED = "https://maps.google.com/maps?q=Maryville%2C%20TN&z=9&output=embed";
export const towns = ["Maryville", "Louisville", "Knoxville", "Alcoa", "Sevierville", "Tellico Village", "Townsend", "Gatlinburg", "Clinton", "Oak Ridge"];

/** Path to a photo in public/img, including the base path GitHub Pages needs. */
export const img = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/${name}`;

export const nav: [href: string, label: string][] = [
  ["/services/", "Services"], ["/work/", "Our work"], ["/about/", "About"],
  ["/reviews/", "Reviews"], ["/blog/", "Blog"], ["/contact/", "Contact"]];

export type Service = {
  id: string; name: string; photo: string; text: string; list: string[];
  /** Service page: heading, second paragraph, stage pairs, whose review to show */
  title: string; more: string; stages: string[]; review: string;
};
export const interior: Service[] = [
  { id: "kitchens", name: "Kitchens", photo: "kitchen-two-tone", title: "Kitchen remodeling",
    text: "New cabinets, counters, backsplash and floor, planned as one room.",
    list: ["Cabinets", "Countertops", "Backsplash tile", "Sinks and faucets", "Kitchen islands", "Flooring"],
    more: "Shaker doors or raised panels, granite or butcher block, plain subway tile or a pattern that stops people in the doorway. The photos here show how different two kitchens from the same crew can look.",
    stages: ["star", "shaker"], review: "Jannette Shyne" },
  { id: "bathrooms", name: "Bathrooms", photo: "bath-vanity", title: "Bathroom remodeling",
    text: "Tiled showers, vanities, tubs and floors, from one fixture to the full room.",
    list: ["Walk-in showers", "Glass enclosures", "Vanities and tops", "Tubs", "Tile floors", "Mirrors and lights"],
    more: "A bathroom packs tile, glass, plumbing and paint into a few square feet. These jobs range from a single new vanity to a room taken back to the studs.",
    stages: ["shower", "gray-shower"], review: "Jr Garcia" },
  { id: "full-remodels", name: "Full remodels", photo: "kitchen-open", title: "Full home remodeling",
    text: "Several rooms, or the whole house, taken from framing to finished paint.",
    list: ["Layout changes", "Framing", "Drywall", "Kitchens and baths", "Flooring throughout", "Trim and paint"],
    more: "Some houses need more than a new counter. Walls move, rooms open up and one floor runs from the front door to the back hall.",
    stages: ["shaker", "gray-shower"], review: "Joseph Proffitt" },
  { id: "flooring", name: "Flooring", photo: "floor-bright-wood", title: "Flooring installation",
    text: "Plank and wood floors for a single room, a hallway or a full level.",
    list: ["Plank flooring", "Wood floors", "Tile floors", "Hallways", "Stair treads", "Baseboards"],
    more: "The floor is the one surface that ties every room together. Light oak tones, weathered gray and warm brown have all gone down on these jobs.",
    stages: [], review: "Jannette Shyne" },
  { id: "tile", name: "Tile", photo: "shower-glass", title: "Tile installation",
    text: "Showers, floors and backsplashes, set in straight lines and tidy corners.",
    list: ["Shower walls", "Shower floors and niches", "Backsplashes", "Large-format floors", "Tub surrounds"],
    more: "Hexagons underfoot, marble-look panels on the wall, a star pattern behind the sink. Cuts around corners, outlets and niches are where tile work shows.",
    stages: ["shower", "gray-shower", "star"], review: "Jannette Shyne" },
  { id: "trim-stairs", name: "Trim & stairs", photo: "stairs-iron", title: "Trim, doors and stairs",
    text: "Treads, risers, doors and the trim that makes a room look finished.",
    list: ["Stair treads and risers", "Iron balusters", "Interior doors", "Baseboards", "Wood paneling"],
    more: "Old carpeted stairs can become wood treads with white risers. Trim closes the gaps between a wall, a floor and a door frame.",
    stages: [], review: "Jr Garcia" },
];
export const exterior: Service[] = [
  { id: "decks", name: "Decks", photo: "deck-pool", title: "Deck building and repair",
    text: "New decks, extensions, stairs and railings, or fresh boards on a sound frame.",
    list: ["New deck frames", "Extensions", "Board replacement", "Railings", "Outdoor stairs", "Poolside decks"],
    more: "A deck can start from bare ground or grow out of the one you have. The photos show both, from posts going into red clay to new boards beside a pool.",
    stages: ["porch"], review: "Jannette Shyne" },
  { id: "screened-porches", name: "Screened porches", photo: "porch-side", title: "Screened porches",
    text: "A roof, a floor and screens, so the evening outside lasts longer.",
    list: ["Raised floors", "Gable and shed roofs", "Screen panels", "Framing", "Exterior trim"],
    more: "East Tennessee evenings come with mosquitoes. A screened porch keeps the breeze and leaves the bugs in the yard.",
    stages: ["porch"], review: "Jannette Shyne" },
  { id: "additions", name: "Additions", photo: "room-open", title: "Home additions",
    text: "More square feet when the house you like has become too small.",
    list: ["Framing", "Exterior walls", "Windows and doors", "Drywall", "Flooring"],
    more: "An addition is every trade in one project: framing, windows, drywall, floors and paint, all meeting an older house without a visible seam.",
    stages: ["porch"], review: "Anuhar Herrera" },
  { id: "windows-doors", name: "Windows & doors", photo: "room-french-doors", title: "Windows and doors",
    text: "French doors, entry doors and windows fitted to the wall around them.",
    list: ["French doors", "Entry doors", "Interior doors", "Window replacement"],
    more: "Changing a window or a door can mean opening the wall around it. A pair of French doors does more for a dark room than another lamp.",
    stages: [], review: "Denise Tindell" },
  { id: "roofing", name: "Roofing", photo: "porch-rafters", title: "Roofing and roof framing",
    text: "Roof work, including the framing over porches and decks.",
    list: ["Porch roofs", "Deck covers", "Rafters and framing"],
    more: "A roof over a deck changes how often you use it. The photos show frames going up over porches and raised decks.",
    stages: ["porch"], review: "Tae Cho" },
  { id: "painting", name: "Painting & drywall", photo: "house-exterior", title: "Painting and drywall",
    text: "Patched walls, rolled rooms and new color on the outside of the house.",
    list: ["Interior painting", "Exterior painting", "Drywall repair", "New drywall", "Shutters and doors"],
    more: "Good paint starts with the wall under it. Holes are filled and sanded before the first coat goes on.",
    stages: [], review: "Antonio Brown" },
];
export const services = [...interior, ...exterior];
export const findService = (id: string) => services.find((s) => s.id === id)!;

/** Two photos of the same job: one during the work, one later. */
export type Stage = { id: string; service: string; name: string; text: string; from: string; to: string; fromAlt: string; toAlt: string };
export const stages: Stage[] = [
  { id: "shower", service: "bathrooms", name: "Glass corner shower", text: "Marble-look walls over a hexagon floor", from: "during-shower", to: "shower-glass", fromAlt: "tiled shower walls and floor with bare studs beside them", toAlt: "the shower with glass panels and black fixtures" },
  { id: "star", service: "kitchens", name: "Star-tile kitchen", text: "White cabinets, butcher block and a farmhouse sink", from: "during-star", to: "kitchen-star-tile", fromAlt: "kitchen with new cabinets, boxes and sawhorses on the floor", toAlt: "the kitchen with star-pattern tile, butcher block counters and a farmhouse sink" },
  { id: "shaker", service: "full-remodels", name: "Open shaker kitchen", text: "Stone counters and a pass-through to the living room", from: "during-shaker", to: "kitchen-shaker", fromAlt: "white cabinets and counters with gaps for the appliances", toAlt: "the kitchen with its range, microwave and dishwasher in place" },
  { id: "porch", service: "screened-porches", name: "Screened porch", text: "From open rafters to a screened room off the back door", from: "during-porch", to: "porch-front", fromAlt: "two workers on ladders framing a porch roof", toAlt: "the porch with screens and a gable roof" },
  { id: "gray-shower", service: "bathrooms", name: "Gray tile bathroom", text: "Vertical tile in the shower, a white vanity outside it", from: "during-gray-shower", to: "bath-vanity", fromAlt: "a shower with gray vertical tile and a bucket on the floor", toAlt: "a white vanity with the gray tiled shower through the doorway" },
];
export const findStage = (id: string) => stages.find((s) => s.id === id)!;

// Home page: customers' own words, cut from the full Google reviews in lib/reviews.json
export const reviews: [quote: string, text: string, name: string][] = [
  ["I am so impressed with the detail and finish work", "Just got my living room and bathroom remodeled … all the workers were so polite and professional.", "Jr Garcia"],
  ["Greg is a very trustworthy man who you can rely on", "Have really enjoyed working with him and his crew on several projects now.", "Tae Cho"],
  ["Their work is solid and professional!", "I am a Realtor in East Tn who highly recommends Jones Dream Home Renovations.", "Denise Tindell"],
  ["They’ll get you taken care of on time and on budget.", "Would hire them for any project from a bathroom remodel to a full custom home.", "Joseph Proffitt"],
  ["They done a excellent job on the tile throughout my home", "I am very satisfied and pleased with the quality of the work and craftsmanship.", "Jannette Shyne"],
  ["Came in and made my home beautiful again", "Very good and professional business.", "Antonio Brown"],
];

export const homePhotos: [string, string][] = [
  ["kitchen-curved-island", "Island with open end shelves"], ["deck-rail", "White railing and wide steps"], ["bath-corner-tub", "Corner tub and long vanity"], ["house-exterior", "Painted siding, shutters and door"],
  ["porch-side", "Screened porch from the yard"], ["stairs-iron", "Wood treads with iron balusters"], ["floor-bright-wood", "Bright wood plank floor"], ["kitchen-oven-wall", "Built-in oven and subway tile"]];

// Written for this concept, not by the company, so every post is labeled as a sample
export type Post = { slug: string; img: string; title: string; min: number; intro: string; body: string };
export const posts: Post[] = [
  { slug: "decide-before-a-kitchen-remodel", img: "kitchen-island-build", title: "Five things to decide before a kitchen remodel", min: 2,
    intro: "Settle these on paper and the first phone call gets a lot more useful.",
    body: `<p>A kitchen has more parts than any other room, and most of them depend on each other. You don’t need a finished design to call a contractor, but a few early answers help.</p><h3>1. Does the layout stay?</h3><p>Keeping the sink and range where they are is simpler than moving them. If you want them moved, say so first, because everything else follows from it.</p><h3>2. Which cabinets?</h3><p>Shaker doors suit almost any house. Two colors, darker below and lighter above, make a room feel taller.</p><h3>3. What sits on top?</h3><p>Butcher block is warm and needs regular oiling. Granite asks for less care. Cabinets go in before most stone tops are measured, so expect a gap between the two.</p><h3>4. Plain tile or a pattern?</h3><p>Subway tile stays in the background. A patterned tile becomes the thing people notice, so keep the counters and doors quiet around it.</p><h3>5. Where will you cook meanwhile?</h3><p>Plan a corner with the microwave, a kettle and a folding table. You will use it more than you think.</p>` },
  { slug: "what-is-behind-a-tiled-shower", img: "during-gray-shower", title: "What happens before a tiled shower gets its glass", min: 2,
    intro: "The part you see is the last layer. Here is the order it goes in.",
    body: `<p>A finished shower looks simple. Getting there takes several steps, and most have to dry before the next one starts.</p><h3>Back to the studs</h3><p>The old surround comes out, and any soft or stained framing is dealt with while the wall is open.</p><h3>Pipes and valve</h3><p>The valve and shower head are set at their final height now. Moving them later means cutting tile.</p><h3>Backer and waterproofing</h3><p>Tile and grout are not waterproof by themselves. The layer behind them keeps water out of the wall.</p><h3>Floor, walls, niche</h3><p>Small tile on the floor follows the slope to the drain and gives your feet more grip. A niche needs to be planned with the tile size, so its edges land on full tiles.</p><h3>Glass comes last</h3><p>Frameless panels are often measured after the tile is up, so there can be a wait between a finished wall and a finished shower.</p>` },
  { slug: "deck-or-screened-porch", img: "porch-front", title: "Open deck, covered deck or screened porch?", min: 2,
    intro: "Three ways to use the same patch of backyard, and how to pick one.",
    body: `<p>All three start with posts, a frame and a floor. What goes above the floor decides how often you will use it.</p><h3>Open deck</h3><p>The simplest of the three, and the sunniest. A good fit beside a pool or for a grill. In July, the middle of the day belongs to somebody else.</p><h3>Covered deck</h3><p>A roof gives shade and lets you leave the cushions out. It also takes some light from the room behind it, so look at which windows sit under it.</p><h3>Screened porch</h3><p>Screens keep out mosquitoes and most leaves. With a fan and a couple of lights it works as another room for much of the year.</p><h3>Thinking ahead</h3><p>If you may want a roof later, mention it before the deck is built. Footings and posts sized for a roof are easier to put in at the start.</p>` },
];
