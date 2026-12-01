import { images } from "./brand";

export type ServicePage = {
  slug: string;
  title: string;
  h1: string;
  meta: string;
  eyebrow: string;
  lead: string;
  listingTitle?: string;
  cta: "book" | "walkthrough";
  image: string;
  imageAlt?: string;
  bookQuery?: string;
  points: { title: string; body: string }[];
  sections?: { heading: string; paragraphs: string[] }[];
  faqs?: { q: string; a: string }[];
  showMoveOutRates?: boolean;
};

export const residentialServices: ServicePage[] = [
  {
    slug: "recurring",
    title: "Recurring House Cleaning Vancouver | Flat Rate | HaldenCleaning",
    h1: "Regular house cleaning that fits your routine",
    meta: "Book weekly, bi-weekly or monthly house cleaning in Vancouver and the Fraser Valley. See the flat rate and room-by-room checklist before you book.",
    eyebrow: "Home cleaning · Recurring",
    lead: "Choose weekly, bi-weekly or monthly visits. You will see the price and cleaning checklist before you book, and your recurring rate stays the same each visit.",
    cta: "book",
    image: images.residential,
    imageAlt: "Vancouver kitchen after a recurring house cleaning visit.",
    points: [
      { title: "Pick a schedule that works for you.", body: "Choose weekly, bi-weekly or monthly cleaning. The quote shows how each frequency changes the price." },
      { title: "Know what is included.", body: "Every visit follows the published room-by-room checklist, so you can see what the team will take care of." },
      { title: "Change your schedule when you need to.", body: "Recurring home cleaning is flexible. You can update or cancel your visits; building contracts are arranged separately." },
    ],
  },
  {
    slug: "deep-clean",
    title: "Deep Cleaning Services in Vancouver | HaldenCleaning",
    h1: "Deep house cleaning in Vancouver",
    meta: "Book a deep house cleaning in Vancouver with oven and fridge interiors included. Compare the 82-point checklist with a standard clean before booking.",
    eyebrow: "Home cleaning · Deep clean",
    lead: "When your home needs extra attention, a deep clean adds baseboards, window tracks, and oven and fridge interiors to the checklist.",
    cta: "book",
    image: images.kitchen,
    imageAlt: "Vancouver kitchen after a deep house cleaning, including inside oven and fridge.",
    points: [
      { title: "A fuller checklist.", body: "The deep-clean visit includes 82 checkpoints, with oven and fridge interiors included in the price." },
      { title: "A clear idea of the work.", body: "The time needed depends on the size of your home and its condition. The checklist shows what is covered in a deep clean." },
      { title: "A good reset for your home.", body: "Some customers start with a deep clean, then choose regular visits to help keep the home in shape." },
    ],
  },
  {
    slug: "move-in-move-out",
    title: "Move-In and Move-Out Cleaning Vancouver | HaldenCleaning",
    h1: "Move-in and move-out cleaning in Vancouver",
    listingTitle: "Move-in / move-out",
    meta: "Moving in or out? Book move-in or move-out cleaning in Vancouver. Review the 96-point checklist, published rates and online booking options.",
    eyebrow: "Home cleaning · Move-in / move-out",
    lead: "Getting ready to hand over the keys or move into a new place? Our move-in and move-out clean is designed for an empty or nearly empty home, with the checklist and price available before you book.",
    cta: "book",
    image: images.hall,
    imageAlt: "Empty Vancouver hallway after a move-in and move-out house cleaning.",
    bookQuery: "service=move-out",
    points: [
      { title: "A detailed 96-point checklist.", body: "The service includes inside cabinets, oven and fridge, plus tracks and baseboards. Review the full scope before booking." },
      { title: "Best for a mostly empty home.", body: "An empty or nearly empty space lets the team reach floors, cabinets and other areas that furniture can block." },
      { title: "A fresh start, with clear expectations.", body: "You will receive the room-by-room scope with your confirmation, so you know what is planned for the visit." },
    ],
    sections: [
      {
        heading: "What is included",
        paragraphs: [
          "The move-in and move-out clean covers 96 checkpoints across the kitchen, bathrooms, bedrooms, living areas, halls and laundry. Inside the oven, fridge and cabinets are included, along with window tracks and baseboards.",
          "On a standard clean, oven, fridge and cabinet interiors are optional add-ons. A deep clean includes the oven and fridge; cabinet interiors remain an add-on. Choose move-in or move-out cleaning when you want all three included in a mostly empty home.",
        ],
      },
      {
        heading: "Move-in cleaning",
        paragraphs: [
          "Book before you unpack so the team can reach the floors, cabinets and window tracks. The same 96-point checklist applies, and you can review it before confirming your visit.",
          "If the home has heavy drywall dust or construction residue, choose post-renovation cleaning instead. That service is planned for the extra dust and cleanup left by renovation work.",
        ],
      },
      {
        heading: "Move-out cleaning",
        paragraphs: [
          "A move-out clean helps you leave the space tidy before handing back the keys. We follow the published room-by-room list, which is also included with your booking confirmation.",
          "The home should be empty or nearly empty. If furniture is staying, a deep clean is usually a better fit because the team may not be able to reach cabinets and floors around larger items.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between move-out and deep cleaning?",
        a: "Move-in and move-out cleaning covers 96 checkpoints and includes inside the oven, fridge and cabinets. Deep cleaning covers 82 checkpoints and includes the oven and fridge; cabinet interiors are an optional add-on. Move-in and move-out cleaning is best for an empty or nearly empty home.",
      },
      {
        q: "Do I need to be out of the home?",
        a: "The home should be empty or nearly empty so we can reach the areas in the checklist. You do not need to stay during the clean; share keys, lockbox or building access instructions when you book.",
      },
      {
        q: "Is the price hourly or flat?",
        a: "The residential price is flat. You will see the quoted amount before booking, and payment is taken at the visit.",
      },
      {
        q: "Can I see the price before I book?",
        a: "Yes. Check the rate table on this page or use the calculator on Pricing. You can then choose a date and complete the booking online; no account is required.",
      },
      {
        q: "Which areas do you cover?",
        a: "Our listed service areas are Vancouver, Burnaby, Richmond, North Vancouver, Surrey and Coquitlam. Five-bedroom and unusual homes are quoted after a walkthrough.",
      },
    ],
    showMoveOutRates: true,
  },
  {
    slug: "post-renovation",
    title: "Post-Renovation Cleaning Vancouver | HaldenCleaning",
    h1: "Post-renovation cleaning for a fresh start",
    meta: "Book post-renovation cleaning in Vancouver and the Fraser Valley for drywall dust, paint specks, sticker residue and window tracks.",
    eyebrow: "Home cleaning · Post-renovation",
    lead: "Renovation work leaves fine dust and residue in places a regular house clean may not cover. We plan the visit around the work that remains.",
    cta: "book",
    image: images.detail,
    points: [
      { title: "Fine dust gets extra attention.", body: "Construction dust can settle again after the first pass, so the cleaning plan accounts for more than a quick floor clean." },
      { title: "Cleaning after the trades.", body: "We remove dust and residue from the areas in the agreed scope. Painting, repairs and other trade work are not included." },
      { title: "A quote based on the work left.", body: "Share photos or arrange a walkthrough so we can understand the size of the job and prepare an accurate quote." },
    ],
  },
  {
    slug: "airbnb-turnover",
    title: "Airbnb Turnover Cleaning Vancouver | HaldenCleaning",
    h1: "Airbnb turnover cleaning in Vancouver",
    meta: "Prepare your Vancouver short-term rental between guests with a room-by-room cleaning checklist, clear add-ons and online booking.",
    eyebrow: "Home cleaning · Airbnb turnover",
    lead: "Get your rental ready for the next guest with a consistent room-by-room clean. Tell us your turnover timing when you book; linens can be supplied by you or added as a laundry service.",
    cta: "book",
    image: images.bedroom,
    points: [
      { title: "A clear room-by-room checklist.", body: "The team follows the residential cleaning checklist so kitchens, bathrooms and guest areas receive the agreed attention." },
      { title: "Plan access in advance.", body: "Include lockbox details, building access and your preferred turnover window with the booking." },
      { title: "Choose the laundry option you need.", body: "Wash-and-fold is available as an add-on. If you provide clean linens, the team can make the beds as part of the visit." },
    ],
  },
];

export const commercialServices: ServicePage[] = [
  {
    slug: "office-cleaning",
    title: "Office Cleaning Vancouver | Per Square Foot | HaldenCleaning",
    h1: "Office cleaning in Vancouver, planned around your workplace",
    meta: "Office cleaning in Vancouver with a schedule and scope tailored to your space. Request a walkthrough and a quote; indicative rates are published online.",
    eyebrow: "Commercial · Offices",
    lead: "Choose daily, five-times-a-week or weekly cleaning. We will review the space with you, confirm the checklist and schedule, then provide a quote and visit documentation.",
    cta: "walkthrough",
    image: images.office,
    points: [
      { title: "Pricing reflects your space.", body: "The published range is $0.10–$0.30 per square foot. The final quote depends on the areas, frequency and level of service you need." },
      { title: "A schedule that works around your team.", body: "We can plan cleaning for evenings, weekends or other agreed hours to limit disruption to staff and visitors." },
      { title: "A clear agreement for ongoing work.", body: "Recurring janitorial service uses a standard 12-month agreement. Project cleaning is arranged separately." },
    ],
  },
  {
    slug: "retail",
    title: "Retail Cleaning Vancouver | HaldenCleaning",
    h1: "Retail cleaning planned around your opening hours",
    meta: "Retail cleaning in Vancouver. Daily or overnight programmes with a walkthrough-confirmed scope.",
    eyebrow: "Commercial · Retail",
    lead: "Keep customer areas, floors, washrooms and staff spaces clean with a schedule that fits your business. We confirm the checklist and quote after a walkthrough.",
    cta: "walkthrough",
    image: images.commercial,
    points: [
      { title: "Service around your trading hours.", body: "Tell us when the space is available, and we will discuss a schedule that works before or after opening." },
      { title: "A scope for each area.", body: "Floors, customer washrooms and staff rooms can each be listed in the agreed cleaning plan." },
      { title: "A quote based on the actual store.", body: "Traffic, size and cleaning frequency affect the price, so we confirm the scope after a walkthrough." },
    ],
  },
  {
    slug: "green-cleaning-program",
    title: "Green Cleaning Program | BOMA / LEED | HaldenCleaning",
    h1: "Green cleaning plans with clear documentation",
    meta: "Green cleaning support in Vancouver with product information and digital inspection reports to help with BOMA Best and LEED v4.1 documentation.",
    eyebrow: "Commercial · Green cleaning program",
    lead: "For buildings with sustainability requirements, we can provide a green cleaning plan, product safety information and digital inspection reports as part of the agreed programme.",
    cta: "walkthrough",
    image: images.detail,
    points: [
      { title: "Documentation for your programme.", body: "We can align the cleaning plan with the documentation needs you identify, including BOMA Best and LEED v4.1 requirements." },
      { title: "Visit records you can review.", body: "Digital inspection reports record the agreed areas and completed work for your team." },
      { title: "Products and procedures in scope.", body: "We can provide the relevant safety data sheets and explain how the cleaning programme will work before service begins." },
    ],
  },
];

export const strataServices: ServicePage[] = [
  {
    slug: "common-areas",
    title: "Strata Common Area Cleaning BC | HaldenCleaning",
    h1: "Strata common-area cleaning in Vancouver",
    meta: "Strata common-area cleaning in Metro Vancouver. Lobbies, hallways, elevators — scoped per building, documented every visit.",
    eyebrow: "Strata · Common areas",
    lead: "Keep lobbies, hallways, elevator cabs and entry areas clean with a plan built around your building and the way residents use it.",
    cta: "walkthrough",
    image: images.strata,
    points: [
      { title: "A schedule that suits the building.", body: "We discuss how often each area needs attention and include the agreed schedule in the scope." },
      { title: "Documented visits.", body: "Visit reports give property managers and council a clear record of the work completed." },
      { title: "One shared scope.", body: "Managers, council members and the cleaning team can refer to the same checklist and service plan." },
    ],
  },
  {
    slug: "amenity-cleaning",
    title: "Strata Amenity Cleaning | Gym, Pool, Party Room | HaldenCleaning",
    h1: "Cleaning for strata amenities",
    meta: "Gym, pool deck, party room, theatre and guest-suite cleaning for Metro Vancouver strata. Checklist-scoped.",
    eyebrow: "Strata · Amenities",
    lead: "Add gyms, pool areas, party rooms, theatres and guest suites to a cleaning plan that shows what is covered in each space.",
    cta: "walkthrough",
    image: images.living,
    points: [
      { title: "The scope reflects the room.", body: "Tell us which equipment and surfaces need cleaning so we can include them in the checklist." },
      { title: "Indoor and outdoor areas vary.", body: "We review the surfaces, access and cleaning needs for each pool or amenity area during the walkthrough." },
      { title: "Guest suites need a turnover plan.", body: "If your building has a bookable guest suite, we can agree on how it should be cleaned between stays." },
    ],
  },
  {
    slug: "caretaking",
    title: "Strata Caretaking | Combined Contract | HaldenCleaning",
    h1: "Strata cleaning and caretaking for your building",
    meta: "Combined cleaning and caretaking for Metro Vancouver strata. One crew, one report, one property-manager contact.",
    eyebrow: "Strata · Caretaking",
    lead: "Combine common-area cleaning with agreed light caretaking tasks, such as checking service rooms, noting lights that need attention or recording parking-area observations.",
    cta: "walkthrough",
    image: images.hall,
    points: [
      { title: "One agreed scope.", body: "Cleaning and the caretaking tasks are listed together, so everyone knows what the team is expected to do." },
      { title: "Clear limits on the work.", body: "We clean and report issues. Repairs and trade work remain with your building’s contractors." },
      { title: "Time and tasks are defined.", body: "The walkthrough helps set the caretaking hours and responsibilities before the contract begins." },
    ],
  },
  {
    slug: "dryer-vent-cleaning",
    title: "Dryer Vent Cleaning Strata | HaldenCleaning",
    h1: "Strata dryer vent cleaning in Metro Vancouver",
    meta: "Arrange dryer-vent cleaning for strata laundry rooms and in-suite vents in Metro Vancouver, with building access and scheduling planned in advance.",
    eyebrow: "Strata · Dryer vents",
    lead: "We arrange cleaning for shared laundry-room vents and in-suite dryer vents, with a building-wide schedule agreed in advance.",
    cta: "walkthrough",
    image: images.laundry,
    points: [
      { title: "Remove accumulated lint.", body: "Cleaning helps clear lint from the agreed vent areas and supports normal airflow through the system." },
      { title: "Coordinate access building-wide.", body: "We help plan dates and resident access so the work can be completed across the building efficiently." },
      { title: "Keep a service record.", body: "The agreed work can be documented with before-and-after photos and included in the building’s inspection reports." },
    ],
  },
];

export function findService(
  list: ServicePage[],
  slug: string,
): ServicePage | undefined {
  return list.find((item) => item.slug === slug);
}
