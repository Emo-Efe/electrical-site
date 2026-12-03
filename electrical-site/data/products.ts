// Product data for the Products page.
// To add a product: add an item to a group. To add a category: add it to the
// categories list at the bottom. Categories with comingSoon: true show a
// "list coming soon" message with a quote button instead of products.
// Photos are picked up automatically, so no code edits are needed:
//  - Wires and cables: one photo per section in public/images/products/
//  - Every other category: a gallery in public/images/gallery/<category-slug>/

export type Item = { name: string; note?: string };

export type Group = {
  name: string;
  description?: string;
  /** Added before the item name in the quote message, e.g. "PVC rigid conduit, 20mm" */
  labelPrefix?: string;
  items: Item[];
  specs?: string[];
  applications?: string[];
  recommendation?: string;
};

export type Category = {
  slug: string;
  title: string;
  overview?: string[];
  recommendation?: string;
  groups?: Group[];
  comingSoon?: boolean;
  /** Show a photo beside each section (used by Wires and cables only) */
  groupImages?: boolean;
};

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const mm = (...sizes: number[]): Item[] => sizes.map((s) => ({ name: `${s}mm` }));
const list = (...names: string[]): Item[] => names.map((name) => ({ name }));
const withNotes = (...rows: [string, string][]): Item[] =>
  rows.map(([name, note]) => ({ name, note }));

const conduit: Category = {
  slug: "conduit",
  title: "Conduit materials",
  overview: [
    "We supply a comprehensive range of electrical conduit pipes, cable management systems, wiring accessories and installation materials, designed to give electrical installations maximum protection, organisation and durability.",
    "The range supports residential buildings, commercial complexes, industrial facilities, hotels, hospitals, shopping malls, estates, infrastructure projects and outdoor installations, including concealed wiring, surface-mounted installations, underground cable protection and industrial cable management.",
  ],
  recommendation:
    "Always use compatible accessories from the same conduit system, or from manufacturers that confirm compatibility. This improves installation quality and reduces loose joints and cable insulation damage.",
  groups: [
    {
      name: "PVC rigid electrical conduit pipes",
      description:
        "Non-metallic protective pipes that house and protect electrical cables against physical damage, moisture and external interference. Widely used in residential, commercial and industrial installations.",
      labelPrefix: "PVC rigid conduit",
      items: mm(16, 20, 25, 32, 38, 40, 50),
      specs: [
        "Material: unplasticised PVC (uPVC), rigid, with a smooth internal bore",
        "Non-conductive",
        "Light, medium or heavy-duty classification",
        "Concealed or surface-mounted installation",
        "Jointed with compatible PVC couplers and manufacturer-approved methods",
        "Standard: IEC 61386-21, where applicable",
      ],
      applications: [
        "Residential building wiring",
        "Commercial electrical installations",
        "Lighting circuits",
        "Socket outlet installations",
        "Distribution board connections",
        "Office and hotel wiring",
        "Concealed wall and ceiling installations",
      ],
      recommendation:
        "Use appropriately classified heavy-duty conduit where it will face mechanical stress. Choose the diameter according to cable quantity, cable size and installation conditions.",
    },
    {
      name: "Galvanised steel electrical conduits (GI)",
      description:
        "Stronger mechanical protection and durability, suited to industrial, commercial and exposed electrical installations.",
      labelPrefix: "Galvanised steel (GI) conduit",
      items: mm(20, 25, 32, 40, 50, 63),
      specs: [
        "Material: galvanised steel, a rigid metallic conduit with zinc coating",
        "Connected with threaded or approved mechanical fittings",
        "Mechanical protection according to the applicable product classification",
        "Standard: IEC 61386-21, where applicable",
      ],
      applications: [
        "Factories and industrial facilities",
        "Generator installations",
        "Mechanical and electrical plant rooms",
        "Commercial buildings",
        "Outdoor electrical installations",
        "Electrical equipment connections",
        "Workshops and warehouses",
      ],
      recommendation:
        "Use corrosion-resistant galvanised conduit in suitable outdoor and industrial environments, and make sure metallic conduit systems have proper electrical continuity and earthing.",
    },
    {
      name: "Flexible metallic conduits",
      description:
        "Mechanical protection for cables where equipment movement, vibration or limited space makes rigid conduit unsuitable.",
      items: list(
        "Galvanised flexible steel conduit",
        "PVC-coated flexible metallic conduit",
        "Liquid-tight flexible metallic conduit",
        "Industrial flexible metallic conduit"
      ),
      applications: [
        "Generator connections",
        "Motor installations",
        "Pump connections",
        "Industrial machinery",
        "Air-conditioning equipment",
        "Control panels",
        "Vibrating equipment installations",
      ],
      recommendation:
        "Choose liquid-tight or PVC-coated versions where moisture or the environment needs extra protection. Flexible metallic conduit must not be relied on as the only means of earth continuity.",
    },
    {
      name: "HDPE underground electrical cable ducts",
      description:
        "Protects underground electrical cables against mechanical damage, soil pressure and environmental exposure.",
      labelPrefix: "HDPE underground cable duct",
      items: [...mm(32, 40, 50, 63, 75, 90, 110, 125, 160), { name: "Larger project-specific diameters" }],
      specs: [
        "Material: high-density polyethylene (HDPE), solid-wall or corrugated depending on application",
        "Underground installation, in coils or straight lengths",
        "Compatible HDPE couplers and approved fusion systems",
        "Strength specified by wall thickness and duct classification",
        "Applicable IEC 61386 requirements and relevant product standards",
      ],
      applications: [
        "Underground power distribution",
        "Estate electrical networks",
        "Streetlight installations",
        "Transformer-to-distribution connections",
        "Solar farm cable routing",
        "Industrial underground cabling",
        "Telecommunications infrastructure",
      ],
      recommendation:
        "Select ducts according to burial depth, soil conditions, expected loading, cable size and project specifications.",
    },
    {
      name: "Conduit accessories and fittings",
      description:
        "A complete conduit installation needs compatible accessories for secure connections, proper cable routing and easy maintenance.",
      items: withNotes(
        ["PVC conduit couplers", "Connecting two conduit pipes"],
        ["PVC inspection bends", "Access for cable pulling and inspection"],
        ["PVC elbows", "Changing conduit direction"],
        ["PVC tees", "Creating branching conduit routes"],
        ["PVC adaptors", "Connecting conduits to boxes and other fittings"],
        ["Male adaptors", "Threaded or compatible box connections"],
        ["Female adaptors", "Connecting conduit systems to threaded entries"],
        ["PVC bushings", "Protecting cable insulation at conduit ends"],
        ["Locknuts", "Securing threaded conduit fittings"],
        ["Saddles and clips", "Supporting and securing conduit pipes"],
        ["Spacer saddles", "Keeping conduit a suitable distance from surfaces"],
        ["Inspection boxes", "Access to conduit wiring routes"],
        ["Draw-in boxes", "Cable installation and maintenance"],
        ["Expansion couplers", "Accommodating thermal movement"],
        ["Conduit reducers", "Connecting different conduit diameters"],
        ["End caps", "Closing unused conduit openings"],
        ["Conduit connectors", "Joining conduit sections and accessories"]
      ),
    },
    {
      name: "Junction boxes and outlet boxes",
      description:
        "Secure enclosures for electrical connections and accessory installations.",
      items: list(
        "PVC 1-way junction box",
        "PVC 2-way junction box",
        "PVC 3-way junction box",
        "PVC 4-way junction box",
        "Round PVC junction box",
        "Square PVC junction box",
        "Weather-resistant junction box",
        "Metal flush box",
        "Surface-mounted metal box",
        "Galvanised steel junction box",
        "Metal adaptable box",
        "Industrial terminal box",
        "Single-gang box",
        "Double-gang box",
        "Triple-gang box",
        "Four-gang box",
        "Deep electrical back box",
        "Switch and socket mounting box"
      ),
      specs: [
        "Material: PVC, uPVC, galvanised steel or suitable metal",
        "Flush-mounted or surface-mounted",
        "Appropriate IP rating where required",
        "Matching conduit and electrical accessories",
        "Standard: IEC 60670, where applicable",
      ],
      applications: [
        "Lighting connections",
        "Switch installations",
        "Socket installations",
        "Distribution connections",
        "Industrial wiring",
        "Cable branching and termination",
      ],
    },
    {
      name: "PVC cable trunking",
      description: "Organised cable routing for buildings and surface-mounted installations.",
      labelPrefix: "PVC cable trunking",
      items: list(
        "12 × 12mm",
        "16 × 16mm",
        "20 × 20mm",
        "25 × 25mm",
        "40 × 25mm",
        "40 × 40mm",
        "50 × 50mm",
        "75 × 50mm",
        "100 × 50mm"
      ),
      applications: [
        "Office wiring",
        "Surface-mounted electrical installations",
        "Data and communication cable management",
        "Commercial buildings",
        "Shops and residential installations",
      ],
    },
    {
      name: "Galvanised cable trunking",
      description: "Available in different widths and depths according to project requirements.",
      items: [{ name: "Galvanised cable trunking", note: "Tell us the width and depth you need" }],
      applications: [
        "Industrial cable routing",
        "Commercial electrical distribution",
        "Plant rooms",
        "Electrical equipment installations",
      ],
    },
    {
      name: "Cable trays",
      description: "Common widths: 50, 100, 150, 200, 300, 450 and 600mm. Tell us the width you need.",
      items: list(
        "Perforated cable trays",
        "Ladder cable trays",
        "Solid-bottom cable trays",
        "Wire-mesh cable trays",
        "Heavy-duty industrial cable trays"
      ),
      applications: [
        "Industrial cable distribution",
        "Power stations",
        "Commercial complexes",
        "Factories",
        "Data centres",
        "Generator rooms",
        "Electrical substations",
      ],
      recommendation:
        "Select cable trays based on cable weight, support spacing, corrosion environment, installation method and available space. Consider cable segregation and earthing and bonding requirements.",
    },
    {
      name: "Cable tray accessories",
      items: list(
        "Cable tray bends",
        "Horizontal elbows",
        "Vertical elbows",
        "Cable tray tees",
        "Cross fittings",
        "Reducers",
        "Coupling plates",
        "Support brackets",
        "Cantilever arms",
        "Cover plates",
        "Tray clamps",
        "Cable tray separators"
      ),
    },
    {
      name: "Cable glands",
      description:
        "Secure cable entry, mechanical retention and environmental protection at electrical equipment enclosures.",
      items: withNotes(
        ["Brass cable glands", "Industrial cable termination"],
        ["Double compression glands", "Suitable armoured cable termination"],
        ["Single compression glands", "Appropriate cable termination applications"],
        ["Nylon cable glands", "General-purpose cable entry"],
        ["Stainless steel glands", "Corrosive and demanding environments"],
        ["Waterproof cable glands", "Equipment needing suitable ingress protection"],
        ["Armoured cable glands", "SWA cable termination"],
        ["PVC cable glands", "Suitable non-armoured cable applications"]
      ),
      recommendation:
        "Cable glands must match the cable construction, diameter, armour type, enclosure entry and required IP rating.",
    },
    {
      name: "Cable gland accessories",
      items: list(
        "Cable gland locknuts",
        "Cable gland shrouds",
        "Earthing tags",
        "Earth washers",
        "Sealing washers",
        "Gland plates",
        "Reducers",
        "Adaptors"
      ),
    },
    {
      name: "Cable ties, clips and wiring management",
      description:
        "Cable organisation, support and neat electrical installations.",
      items: list(
        "Nylon cable ties",
        "Heavy-duty cable ties",
        "Stainless steel cable ties",
        "UV-resistant cable ties",
        "Releasable cable ties",
        "Cable clips",
        "Cable saddles",
        "Cable markers",
        "Cable identification tags",
        "Cable numbering sleeves",
        "Spiral cable wraps",
        "Cable protectors",
        "Cable sleeves",
        "Cable separators",
        "Cable support brackets"
      ),
      applications: [
        "Electrical panels",
        "Industrial wiring",
        "Generator installations",
        "Office cable management",
        "Data centres",
        "Lighting installations",
        "Solar installations",
      ],
    },
    {
      name: "Wiring installation accessories",
      description: "Essential accessories for professional electrical wiring installations.",
      items: withNotes(
        ["Terminal blocks", "Connecting electrical conductors"],
        ["Connector strips", "Secure conductor connections"],
        ["Cable lugs", "Cable termination"],
        ["Aluminium lugs", "Aluminium conductor termination"],
        ["Bi-metallic lugs", "Connecting aluminium conductors to copper-compatible terminals"],
        ["Cable ferrules", "Terminating stranded conductors"],
        ["Heat shrink tubes", "Electrical insulation and protection"],
        ["Insulation tapes", "Electrical insulation and identification"],
        ["Cable markers", "Cable identification"],
        ["Wire connectors", "Joining compatible electrical conductors"],
        ["Cable sleeves", "Cable protection and identification"],
        ["Earthing connectors", "Earthing and bonding connections"],
        ["Cable cleats", "Supporting and restraining cables"]
      ),
    },
  ],
};

const wires: Category = {
  slug: "wires-and-cables",
  title: "Wires and cables",
  groupImages: true,
  overview: [
    "We supply building wires and a wide range of power and control cables for residential, commercial and industrial projects.",
    "Cable sizes, core counts and specifications are confirmed against the individual item supplied. Send us your cable schedule or requirements and we will quote.",
  ],
  groups: [
    {
      name: "Wires and cables",
      items: list(
        "Building wires",
        "Flexible cables",
        "Control cables",
        "Armoured cables",
        "Non-armoured cables",
        "XLPE cables",
        "FRZHLS cables",
        "Bare conductors"
      ),
    },
    {
      name: "Solar cables",
      description: "Cables for solar installations.",
      items: [{ name: "Solar cables", note: "Tell us the size and length you need" }],
    },
    {
      name: "Aluminium conductors",
      description: "Our full range of aluminium conductors.",
      items: [{ name: "Aluminium conductors (all types)", note: "Tell us the type, size and length you need" }],
    },
  ],
};

const power: Category = {
  slug: "power-and-distribution",
  title: "Power and distribution materials",
  overview: [
    "Switchgear, protection and distribution equipment for homes, businesses and industrial sites.",
  ],
  groups: [
    {
      name: "Power and distribution equipment",
      items: [
        { name: "MCBs" },
        { name: "MCCBs" },
        { name: "Changeover switches" },
        { name: "Contactors" },
        { name: "Fuse bases" },
        { name: "Distribution boards" },
        { name: "Panels" },
        { name: "Other protection equipment" },
        { name: "Hisense power transformer", note: "Ask for ratings and availability" },
      ],
    },
  ],
};

const switches: Category = {
  slug: "switches-and-sockets",
  title: "Switches and sockets",
  overview: ["Everyday wiring accessories for homes, offices and commercial buildings."],
  groups: [
    {
      name: "Switches, sockets and plugs",
      items: list("Switches", "Sockets", "Plugs", "Other wiring accessories"),
    },
  ],
};

const lighting: Category = {
  slug: "fittings-and-lighting",
  title: "Fittings and lighting materials",
  overview: ["Lighting for indoor and outdoor use, including selected smart-lighting products."],
  groups: [
    {
      name: "Lighting",
      items: list(
        "LED lighting",
        "Indoor fittings",
        "Outdoor fittings",
        "Decorative lighting",
        "Smart lighting (selected products)"
      ),
    },
  ],
};

// CONFIRM WITH CLIENT: Top Shield TS-615 and TS 202 come from public product
// listings, not from the client. Remove any product he does not stock.
const waterproofing: Category = {
  slug: "purechem-waterproofing",
  title: "Purechem waterproofing",
  overview: [
    "Waterproofing solutions from Purechem's Top Shield range, made to protect buildings and structures against water leakage and dampness.",
    "Tell us where the waterproofing is needed and the area to be covered, and we will recommend suitable products and quote.",
  ],
  groups: [
    {
      name: "Top Shield waterproofing",
      description:
        "Waterproofing products for roofs, wet areas, swimming pools, water tanks, reservoirs and concrete structures.",
      items: [
        {
          name: "Top Shield TS-615 SuperFlex 2K",
          note: "Two-component, polymer-modified waterproofing membrane for roofs, wet areas, pools and tanks",
        },
        {
          name: "Top Shield TS 202 liquid integral waterproofing compound",
          note: "Liquid compound for waterproofing concrete",
        },
        { name: "Other Top Shield products", note: "Ask us about the full range" },
      ],
      applications: [
        "Roof areas",
        "Wet areas",
        "Swimming pools",
        "Water tanks and reservoirs",
        "Pre-cast joints",
      ],
    },
    {
      name: "Related products",
      items: [{ name: "Topgit PVC gum", note: "Ask for details and availability" }],
    },
  ],
};

export const categories: Category[] = [
  conduit,
  wires,
  { slug: "earthing", title: "Earthing materials", comingSoon: true },
  { slug: "protection", title: "Protection materials", comingSoon: true },
  power,
  { slug: "overhead", title: "Overhead materials", comingSoon: true },
  switches,
  lighting,
  waterproofing,
];