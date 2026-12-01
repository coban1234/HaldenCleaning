export type Area = {
  slug: string;
  name: string;
  photo: string;
  intro: string;
  stock: string;
  access: string;
  mix: string;
  body: string[];
};

export const areas: Area[] = [
  {
    slug: "vancouver",
    name: "Vancouver",
    photo:
      "https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=1400&q=80",
    intro:
      "Looking for house cleaning in Vancouver? Choose a one-time or recurring visit, review the room-by-room checklist and see your flat rate before you book.",
    stock:
      "We clean houses, condos and apartments across Vancouver. Let us know the size of your home and what kind of cleaning you need so you can choose the right service.",
    access:
      "When booking, share any parking instructions, elevator reservations or building access details. This gives the team the information it needs to plan the visit.",
    mix: "Choose weekly, bi-weekly or monthly recurring cleaning, or book a one-time visit. Standard, deep and move-in or move-out cleaning each have a clear checklist and published price.",
    body: [
      "For regular upkeep, choose a weekly, bi-weekly or monthly house cleaning. The calculator shows how the visit frequency affects your price before you book.",
      "If your home needs extra attention, a deep clean includes more detail than a standard visit. For an empty or nearly empty home, move-in and move-out cleaning includes inside cabinets, oven and fridge.",
      "You can review the room-by-room checklist before confirming your service. Optional extras, such as inside the oven or fridge on a standard clean, are listed separately with their prices.",
      "We serve Vancouver as well as Burnaby, Richmond, North Vancouver, Surrey and Coquitlam. Residential cleaning prices are published online, so you can check the scope and cost before choosing a visit.",
    ],
  },
  {
    slug: "burnaby",
    name: "Burnaby",
    photo:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    intro:
      "House cleaning in Burnaby for Metrotown and Brentwood condos, the heights bungalows, and townhouses in Edmonds. Review the checklist and see your flat rate before you book.",
    stock:
      "We clean condos around Metrotown and Brentwood, 1950s–70s bungalows on the heights, and townhouses in Edmonds and the Big Bend fringe. A two-bedroom in Burnaby is often a townhouse of about 1,100 sq ft, larger than a typical Vancouver condo.",
    access:
      "Townhouse complexes usually have signed visitor parking. Include the stall number and any gate code when you book. High-rises around Metrotown may need elevator reservations, as downtown Vancouver buildings do.",
    mix: "Burnaby bookings are often family townhomes on a weekly or bi-weekly schedule. Standard, deep and move-in or move-out cleaning each have a published checklist and price.",
    body: [
      "House cleaning in Burnaby is planned on a local route so recurring visits can stay on Burnaby days. That helps a familiar team return when the schedule allows.",
      "Some Metrotown buildings ask for product information when a suite is cleaned. Safety data sheets for in-suite products are available on request.",
      "Capitol Hill and Burnaby North bungalows often have original tile baths. A deep clean includes more grout and shower-glass work than a standard visit; that difference is listed in the comparison table.",
      "A typical Burnaby three-bedroom, two-bath townhouse is quoted from the published three-bed rate. If the home is larger than the table, we confirm the price after a walkthrough.",
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    photo:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80",
    intro:
      "House cleaning in Richmond for City Centre condos, Steveston and Terra Nova houses, and townhome rows. Choose a visit, review the checklist and see the flat rate before you book.",
    stock:
      "Much of Richmond’s housing is newer: 1990s–2010s houses in Steveston and Terra Nova, concrete buildings along No. 3 Road, and condos near the Canada Line. Kitchens are often larger, and shoe-off households are common.",
    access:
      "Most houses have driveways. Condos along the Canada Line may need elevator bookings at peak times. Share building access when you book so the team can plan the visit.",
    mix: "Multi-generational houses are common. Move-in and move-out cleaning is often booked around lease turnover near City Centre and the bridgeheads.",
    body: [
      "House cleaning in Richmond is staffed for households where more than one language may be used at the door, including English and Mandarin.",
      "Steveston and Terra Nova kitchens often have a wok burner or extra cooktop. The kitchen checklist includes the cooktop, knobs, appliance exteriors and backsplash.",
      "City Centre condos follow similar building rules to downtown Vancouver. Insurance and WCB documents are on file when a building asks for them.",
      "Residential prices in Richmond use the same published table as the rest of our service areas, with no municipal surcharge.",
    ],
  },
  {
    slug: "north-vancouver",
    name: "North Vancouver",
    photo:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80",
    intro:
      "House cleaning in North Vancouver for Lonsdale condos, Lynn Valley houses and Deep Cove homes. Stairs, parking and access details are part of the booking, not extras at the door.",
    stock:
      "North Vancouver mixes Lonsdale corridor towers, post-war houses on the hill, and larger family homes in Lynn Valley and Windsor Park. Many homes have a lower entry, a main floor and a basement suite that we clean only if it is included in the booking.",
    access:
      "Street parking on the hill is often tight or permit-only. Deep Cove and Dollarton travel is included in the published rate — there is no North Shore surcharge. Include parking instructions and pet details when you book.",
    mix: "Detached homes and pets are more common than in Vancouver. If some rooms should be skipped, list them so the checklist and price stay accurate.",
    body: [
      "A standard house cleaning in North Vancouver includes halls, banisters and the shoe area. Hiking-season grit at the entry is part of a regular visit.",
      "Lower Lonsdale buildings may need elevator bookings, fobs and insurance on file. Upper Capilano and Braemar houses are usually driveway visits with a longer checklist.",
      "Wet entries in mud season are included on a recurring visit. Post-renovation drywall dust is a different service.",
      "North Vancouver recurring cleaning is scheduled on a clustered route so visits are not treated as a special trip.",
    ],
  },
  {
    slug: "surrey",
    name: "Surrey",
    photo:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
    intro:
      "Cleaning services in Surrey for Whalley towers, Fleetwood and Newton family homes, and larger South Surrey lots. Choose house cleaning, review the checklist and see your flat rate before you book.",
    stock:
      "Surrey housing runs from SkyTrain-area towers in Whalley and King George, to family houses in Fleetwood, Newton and Cloverdale, to larger lots in South Surrey and Grandview. Home size and muddy driveways are the details hourly quotes often miss.",
    access:
      "Most houses have driveways. Towers need elevator bookings like Vancouver. Newer cul-de-sacs may have visitor-parking limits — include the stall when you book.",
    mix: "Family houses and weekly or bi-weekly cleaning are the most common bookings. Move-out cleaning is frequent around rental turnover in Whalley and Guildford.",
    body: [
      "Cleaning services in Surrey are quoted from the published room-by-room table, including the 4-bed, 3-bath rate, so the price is agreed before the visit.",
      "South Surrey kitchens and bonus rooms can sit at the top of the standard table. Five-bedroom homes and legal suites are quoted after a walkthrough.",
      "Surrey and the eastern Burnaby edge are covered on a clustered route. English and Punjabi are both used at the door where needed.",
      "City Centre towers and townhouse complexes may need certificates of insurance. We send those before the first visit when the building asks.",
    ],
  },
  {
    slug: "coquitlam",
    name: "Coquitlam",
    photo:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    intro:
      "Cleaning services in Coquitlam for Burquitlam towers, Westwood Plateau and Burke Mountain houses, and Maillardville homes. Review the checklist and published price before you book.",
    stock:
      "Coquitlam includes towers along the Evergreen Line, family houses in Westwood Plateau and Burke Mountain, and older, smaller homes in Maillardville. Many Plateau houses have three floors, so bedroom count alone can understate the work.",
    access:
      "Gated Plateau streets and visitor parking in Burquitlam towers are the two common access patterns. Gate codes and elevator bookings go in the form.",
    mix: "New-condo bookings are common near Burquitlam and Coquitlam Centre, with recurring family-house cleaning up the hill.",
    body: [
      "Cleaning services in Coquitlam start with an honest size check. Burke Mountain and Westwood Plateau homes listed as two-bedroom can still be over 2,000 sq ft; we confirm square footage before locking a flat rate.",
      "Maillardville’s older kitchens and baths often need a deep clean as the first visit if the home has not been professionally cleaned in a year.",
      "Evergreen Line towers are new enough that move-in cleaning is common: construction dust, sticker residue and window tracks. That is the move-in and move-out service, not a standard recurring visit.",
      "Coquitlam is scheduled alongside nearby Burnaby days, so a recurring visit is not a special trip with a special fee.",
    ],
  },
];

export function areaBySlug(slug: string) {
  return areas.find((area) => area.slug === slug);
}
