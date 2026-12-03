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
  /** Shown as "For an accurate quotation, tell us: ..." */
  orderNote?: string;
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
    "Distribution boards, panels and related equipment for homes, businesses and industrial sites.",
  ],
  groups: [
    {
      name: "Distribution equipment",
      items: list("Distribution boards", "Panels", "Fuse bases"),
    },
  ],
};

const protection: Category = {
  slug: "protection",
  title: "Protection devices",
  overview: [
    "We supply electrical protection and control equipment for residential installations, commercial buildings, industrial facilities, power distribution systems and construction projects, chosen for safety, performance and durability.",
    "Tell us the rating and quantity you need and we will quote.",
  ],
  groups: [
    {
      name: "Circuit protection and control",
      items: withNotes(
        ["MCBs", "Miniature circuit breakers"],
        ["MCCBs", "Moulded case circuit breakers"],
        ["ACBs", "Air circuit breakers"],
        ["RCCBs", "Residual current circuit breakers"],
        ["AC circuit breakers", "Ask for ratings"],
        ["DC circuit breakers", "Ask for ratings"],
        ["Changeover switches", "Switch between mains and generator supply"],
        ["Magnetic contactors", "Switching and control of electrical loads"],
        ["Thermal overload relays", "Protection for motors and equipment"],
        ["Industrial control accessories", "Ask for what you need"]
      ),
    },
  ],
};

const transformers: Category = {
  slug: "transformers",
  title: "Transformers",
  overview: [
    "We supply and source power transformers for voltage conversion and electrical distribution in residential estates, commercial buildings, industrial plants, substations and utility projects.",
    "Capacities, voltages and configurations can be supplied according to project requirements.",
  ],
  recommendation:
    "Only qualified and authorised electrical personnel should install, test, operate or maintain high-voltage transformer equipment.",
  orderNote:
    "the capacity (kVA or MVA), the primary and secondary voltage, single or three phase, copper or aluminium winding, the cooling arrangement, vector group, impedance, tap changer type, the installation environment, any protection accessories you need, and the standards and test documents you require.",
  groups: [
    {
      name: "Hisense power transformer",
      items: [{ name: "Hisense power transformer", note: "Ask for ratings and availability" }],
    },
    {
      name: "Distribution transformers",
      description:
        "Reduce medium-voltage supply to the lower voltage used by homes, businesses and industry. Typical voltages are 11 kV / 0.415 kV and 33 kV / 0.415 kV, with other configurations on request.",
      labelPrefix: "Distribution transformer",
      items: list("25 kVA", "50 kVA", "100 kVA", "200 kVA", "300 kVA", "500 kVA", "1,000 kVA", "1,500 kVA", "2,500 kVA"),
    },
    {
      name: "Power transformers",
      description:
        "High-capacity transformers for transmission networks, utility substations, industrial plants and major infrastructure. The typical voltage is 33 kV / 11 kV, with other configurations to engineering requirements.",
      labelPrefix: "Power transformer",
      items: list("2.5 MVA", "5 MVA", "7.5 MVA", "10 MVA", "15 MVA", "20 MVA", "25 MVA", "30 MVA"),
    },
    {
      name: "Step-down transformers",
      description: "Reduce a higher voltage to the operating voltage your equipment or network needs.",
      labelPrefix: "Step-down transformer",
      items: list("11 kV to 415 V", "33 kV to 415 V", "11 kV to 400 V", "33 kV to 11 kV", "Custom voltage conversion"),
    },
    {
      name: "Step-up transformers",
      description:
        "Increase voltage for efficient power transmission, including solar and renewable energy projects and power generation plants.",
      items: [{ name: "Step-up transformers", note: "Tell us the voltages and capacity" }],
    },
    {
      name: "Special-purpose transformers",
      description: "Depending on manufacturer availability and project specifications.",
      items: list(
        "Isolation transformers",
        "Autotransformers",
        "Dry-type transformers",
        "Furnace transformers",
        "Solar power transformers",
        "Industrial control transformers",
        "Voltage stabilisation transformers"
      ),
    },
    {
      name: "Transformer accessories",
      description: "Availability and compatibility depend on the transformer design.",
      items: list(
        "High-voltage bushings",
        "Low-voltage bushings",
        "Terminal connectors",
        "Cable termination kits",
        "Surge arresters",
        "Protective fuses",
        "Buchholz relays",
        "Pressure relief devices",
        "Oil and winding temperature indicators",
        "Magnetic oil level gauges",
        "Cooling fans",
        "Silica gel breathers",
        "Transformer insulating oil",
        "Gaskets and sealing materials"
      ),
    },
  ],
};

const lugs: Category = {
  slug: "cable-lugs",
  title: "Cable lugs",
  overview: [
    "We supply copper, tinned copper, aluminium and bimetallic cable lugs for secure, dependable connections in distribution boards, switchgear, transformers, generators, control panels, busbars and industrial machinery.",
  ],
  orderNote:
    "the conductor size and material (copper or aluminium), the cable construction (solid, stranded or flexible), the terminal hole size (such as M6, M8, M10 or M12), single or double hole, barrel length, straight or angled, indoor or outdoor use, and any standard you need.",
  groups: [
    {
      name: "Copper cable lugs",
      description: "For terminating copper conductors and connecting cables to electrical equipment.",
      items: withNotes(
        ["Standard copper cable lugs", ""],
        ["Heavy-duty copper cable lugs", ""],
        ["Copper tubular compression lugs", ""],
        ["Tinned copper cable lugs", "Tin coating helps reduce oxidation and corrosion"],
        ["Long-barrel copper cable lugs", ""],
        ["Short-barrel copper cable lugs", ""],
        ["Single-hole copper lugs", ""],
        ["Double-hole copper lugs", ""],
        ["Straight copper terminal lugs", ""],
        ["Angled copper cable lugs", ""]
      ).map(({ name, note }) => ({ name, note: note || undefined })),
    },
    {
      name: "Aluminium and bimetallic lugs",
      description:
        "Aluminium lugs terminate aluminium conductors. Bimetallic lugs join an aluminium barrel to a copper palm for aluminium-to-copper connections.",
      items: list("Aluminium cable lugs", "Bimetallic copper-aluminium cable lugs"),
    },
    {
      name: "Heavy-duty industrial cable lugs",
      description:
        "For larger power conductors and demanding installations such as industrial transformers, generator connections and main distribution panels.",
      items: [{ name: "Heavy-duty industrial cable lugs" }],
    },
    {
      name: "Cable lug sizes",
      description: "Catalogue sizes by conductor cross-section. Availability is confirmed when we quote.",
      labelPrefix: "Cable lug",
      items: list("6mm²", "10mm²", "16mm²", "25mm²", "35mm²", "50mm²", "70mm²", "95mm²", "120mm²", "150mm²", "185mm²", "240mm²", "300mm²", "400mm²"),
    },
  ],
};

const earthing: Category = {
  slug: "earthing",
  title: "Earthing materials",
  overview: [
    "We supply a comprehensive range of electrical earthing materials, grounding accessories and protective bonding solutions for residential buildings, commercial developments, industrial installations, transformer substations, telecommunications facilities and infrastructure projects.",
    "Ask us for technical specifications, standards and product documentation for any item.",
  ],
  recommendation:
    "Earthing requirements depend on the installation design and the applicable standards. Conductor sizes and electrode quantities should be calculated for each project, not chosen from a product list alone, and ground enhancement compounds do not replace correct electrode design and soil-resistivity assessment.",
  groups: [
    {
      name: "Earth rods and electrodes",
      description:
        "Electrodes driven into the ground to connect an installation to the general mass of earth. Common diameters run from 12 to 25mm and common lengths from 1.2 to 3.0m. Available sizes vary by manufacturer.",
      items: list(
        "Copper-bonded earth rods",
        "Solid copper earth rods",
        "Stainless steel earth rods",
        "Galvanised steel earth rods",
        "Threaded earth rods",
        "Non-threaded earth rods",
        "Deep-driven earth electrodes",
        "Earth rod extension rods",
        "Earth rod coupling connectors",
        "Earth rod driving heads",
        "Earth rod driving studs",
        "Earth rod driving spikes"
      ),
    },
    {
      name: "Earthing cables and copper conductors",
      description:
        "Low-impedance paths for fault currents. Common sizes run from 1.5mm² to 240mm², with larger sizes for industrial, commercial and substation work.",
      items: list(
        "Green and yellow PVC insulated earth cables",
        "Bare copper earthing cables",
        "Stranded copper earth conductors",
        "Flexible copper earthing cables",
        "Tinned copper earth cables",
        "Single-core protective earth cables",
        "Copper bonding conductors",
        "High-flexibility copper grounding cables",
        "Copper earth tapes",
        "Copper earth strips"
      ),
    },
    {
      name: "Earthing clamps and connectors",
      description:
        "Secure connections between earth rods, conductors, metallic structures and other grounding components.",
      items: list(
        "Earth rod clamps",
        "Copper earth clamps",
        "Brass earth clamps",
        "Stainless steel earth clamps",
        "Cable-to-rod connectors",
        "Rod-to-rod connectors",
        "Cable-to-tape connectors",
        "Parallel groove clamps",
        "Universal bonding clamps",
        "Pipe earthing clamps",
        "Water pipe bonding clamps",
        "Structural steel bonding clamps",
        "Beam clamps",
        "U-bolt earth clamps",
        "Mechanical earth connectors"
      ),
    },
    {
      name: "Earth bars and main earthing terminals",
      description:
        "A central connection point for protective conductors and equipotential bonding. Common configurations run from 4-way to 20-way and larger.",
      items: list(
        "Main earthing bars",
        "Copper earth bars",
        "Tinned copper earth bars",
        "Distribution board earth bars",
        "Neutral and earth terminal bars",
        "Equipotential bonding bars",
        "Disconnecting earth bars",
        "Testing earth bars",
        "Insulated earth bars",
        "Custom-designed copper earth bars",
        "Earth bar mounting insulators",
        "Earth bar terminal accessories"
      ),
    },
    {
      name: "Earth inspection pits and chambers",
      description:
        "Accessible points for inspecting, testing and maintaining underground earthing connections.",
      items: list(
        "Plastic earth inspection pits",
        "Concrete earth inspection chambers",
        "Heavy-duty inspection pits",
        "Lightweight inspection chambers",
        "Underground earth rod chambers",
        "Earth testing chambers",
        "Inspection pit covers",
        "Adjustable inspection chambers",
        "Earth rod access chambers",
        "Inspection pit identification labels"
      ),
    },
    {
      name: "Earth plates and copper earthing tapes",
      description:
        "Additional electrode arrangements where the earthing design and site conditions require them.",
      items: list(
        "Copper earth plates",
        "Copper-bonded earth plates",
        "Galvanised steel earth plates",
        "Solid copper earthing strips",
        "Tinned copper earth tapes",
        "Copper earthing flats",
        "Earth grid conductors",
        "Copper earth mesh",
        "Substation grounding mats",
        "Foundation earthing conductors"
      ),
    },
    {
      name: "Earthing backfill and ground enhancement",
      description:
        "Materials that improve the electrical characteristics of the soil around earth electrodes where site conditions require it.",
      items: list(
        "Bentonite earthing compound",
        "Conductive ground enhancement compounds",
        "FurseCEM conductive aggregate",
        "Conductive concrete",
        "Earthing backfill compounds",
        "Soil conditioning materials for earthing",
        "Corrosion-compatible electrode backfill materials"
      ),
    },
    {
      name: "Equipotential bonding materials",
      description:
        "Connect conductive parts together to reduce dangerous voltage differences during electrical faults.",
      items: list(
        "Main equipotential bonding conductors",
        "Supplementary bonding conductors",
        "Copper bonding cables",
        "Flexible copper bonding braids",
        "Tinned copper bonding braids",
        "Metallic pipe bonding clamps",
        "Structural steel bonding connectors",
        "Cable tray bonding jumpers",
        "Flexible bonding straps",
        "Door bonding straps",
        "Equipment bonding links",
        "Water installation bonding clamps",
        "HVAC bonding accessories",
        "Cable gland bonding accessories"
      ),
    },
    {
      name: "Lightning protection and earthing accessories",
      description:
        "Air terminals, down conductors, bonding accessories and earth termination arrangements for lightning protection systems.",
      items: list(
        "Copper lightning air terminals",
        "Stainless steel air terminals",
        "Aluminium air terminals",
        "Copper down conductors",
        "Aluminium down conductors",
        "Lightning protection conductor clips",
        "Conductor holders",
        "Test clamps",
        "Inspection joints",
        "Lightning protection connectors",
        "Roof conductor holders",
        "Flat tape connectors",
        "Cross connectors",
        "Down conductor saddles",
        "Lightning protection earth rods",
        "Lightning protection inspection pits",
        "Lightning protection bonding clamps"
      ),
    },
    {
      name: "Earthing for distribution boards and control panels",
      description:
        "Protective earthing and bonding inside electrical panels and distribution systems.",
      items: list(
        "Protective earth terminal blocks",
        "DIN rail earth terminals",
        "Copper earth terminal bars",
        "Panel earth bonding studs",
        "Earth terminal connectors",
        "Protective earth distribution blocks",
        "Earth bonding jumpers",
        "Panel bonding cables",
        "Grounding terminal connectors",
        "Earth bar insulation supports",
        "Earth bar mounting brackets",
        "Panel earth identification labels",
        "Copper earth links",
        "Cable gland earth plates",
        "Protective conductor terminal accessories"
      ),
    },
    {
      name: "Earthing for transformers and generators",
      description:
        "Grounding materials for transformer and generator installations, which need carefully engineered fault-current paths. Transformer neutral earthing, equipment earthing and lightning protection earthing must be designed as an integrated system where the design requires it.",
      items: list(
        "Transformer neutral earthing conductors",
        "Copper earth bars",
        "Copper earth tapes",
        "Copper-bonded earth rods",
        "Earth electrode connectors",
        "Transformer tank bonding cables",
        "Generator frame earthing cables",
        "Neutral grounding accessories",
        "Substation earth grid conductors",
        "Flexible copper bonding braids",
        "Earth inspection pits",
        "Earth disconnecting links",
        "Earth bar connectors",
        "Grounding clamps",
        "Cable gland bonding accessories"
      ),
    },
    {
      name: "Earthing testing and measurement equipment",
      description:
        "Equipment for verifying that installed earthing systems meet their design and safety requirements.",
      items: list(
        "Digital earth resistance testers",
        "Earth ground clamp testers",
        "Soil resistivity testers",
        "Four-terminal earth resistance testers",
        "Earth continuity testers",
        "Digital insulation resistance testers",
        "Multifunction electrical installation testers",
        "Earth test leads",
        "Earth testing spikes",
        "Auxiliary earth electrodes",
        "Earth test clamps",
        "Grounding system monitoring accessories"
      ),
    },
  ],
};

const overhead: Category = {
  slug: "overhead",
  title: "Overhead materials",
  overview: [
    "We supply overhead electrical installation materials for power distribution networks, electrification, utility infrastructure, commercial development and industrial installations.",
    "Tell us your project requirements and we will quote for the materials you need.",
  ],
  groups: [
    {
      name: "Overhead line materials",
      items: list(
        "Overhead line conductors and accessories",
        "Electrical insulators and insulator fittings",
        "Cable connectors, clamps and lugs",
        "Crossarms and line hardware",
        "Lightning arresters and surge protection",
        "Drop-out fuses and fuse accessories",
        "Stay sets, guy wires and accessories",
        "Earthing and grounding materials",
        "Distribution protection and switching equipment",
        "Electrical poles and installation accessories"
      ),
    },
  ],
};

const switches: Category = {
  slug: "switches-and-sockets",
  title: "Switches and sockets",
  overview: [
    "We supply electrical switches, socket outlets, wiring accessories and smart control products for homes, offices, hotels, shopping complexes, industrial facilities and modern smart homes.",
    "Ask us about ratings, finishes, colours and configurations for any item.",
  ],
  recommendation:
    "Choose switches and sockets with ratings that suit the load they will control or supply, and confirm the exact voltage, current rating and IP rating on the manufacturer's datasheet. Installation should be carried out by qualified electrical personnel.",
  groups: [
    {
      name: "Electrical switches",
      items: list(
        "One-gang one-way switch",
        "One-gang two-way switch",
        "Two-gang switch",
        "Three-gang and four-gang switches",
        "Intermediate switches",
        "Bell push switches",
        "Dimmer switches",
        "Double-pole switches",
        "Weatherproof switches"
      ),
      recommendation:
        "LED lamps must be compatible with the dimmer to prevent flickering, buzzing and unstable operation. Weatherproof switches are rated by IP level (for example IP55, IP65 or IP66), so choose one that suits the environment.",
    },
    {
      name: "Socket outlets",
      items: list(
        "13A single socket outlet",
        "13A double socket outlet",
        "15A and 16A socket outlets",
        "20A socket outlets",
        "32A industrial socket outlets",
        "USB charging socket outlets",
        "Television and satellite outlets",
        "RJ45 data and network outlets",
        "Telephone outlets",
        "Floor box socket outlets"
      ),
      recommendation:
        "The socket, plug and circuit protection must be correctly matched. For USB sockets, choose models with verified charging output and electrical safety certification.",
    },
    {
      name: "Smart switches and controls",
      items: list(
        "Wi-Fi smart switch",
        "Touch-sensitive switch",
        "Smart dimmer switch",
        "Zigbee smart switch",
        "Bluetooth smart switch",
        "Motion sensor switch",
        "Remote-control switch",
        "Smart curtain switch",
        "Smart scene switch",
        "Smart fan controller"
      ),
      recommendation:
        "Before buying, check Wi-Fi frequency compatibility (2.4GHz where required), whether a neutral wire is needed, the maximum switching load, LED compatibility, app compatibility and any hub requirement.",
    },
    {
      name: "Special-purpose switches",
      items: list(
        "Cooker control switch",
        "Water heater switch",
        "Fan isolator switch",
        "Air conditioner isolator",
        "Pull-cord switch",
        "Emergency stop switch",
        "Key switch",
        "Selector switch",
        "Rotary switch",
        "Push button switch",
        "Limit switch",
        "Pressure switch",
        "Timer switch",
        "Photocell switch",
        "Motion detector"
      ),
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
  lugs,
  earthing,
  protection,
  transformers,
  power,
  overhead,
  switches,
  lighting,
  waterproofing,
];