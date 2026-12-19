export type ProductId =
  | "tmt"
  | "angles"
  | "channels"
  | "pipes"
  | "round"
  | "square"
  | "wire"
  | "nails";

export type Product = {
  id: ProductId;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  specs: {
    sizes: string;
    grade: string;
    supply: string;
  };
};

export const products: Product[] = [
  {
    id: "tmt",
    name: "TMT Bars",
    tagline: "The backbone of every slab, beam and column",
    description:
      "High-strength ribbed bars that grip concrete firmly. Available by the piece for home builders and by the tonne for contractors.",
    tags: ["8 mm to 32 mm", "Cut to length", "Bundles & loose"],
    specs: {
      sizes: "8, 10, 12, 16, 20, 25, 32 mm",
      grade: "Fe 500D / Fe 550D (IS 1786)",
      supply: "12 m (40 ft) • Piece or Tonne",
    },
  },
  {
    id: "angles",
    name: "Angles",
    tagline: "Clean L-sections for frames and trusses",
    description:
      "Equal and unequal angles for gates, grills, roof trusses and fabrication work of every size.",
    tags: ["Equal & unequal", "Light to heavy", "Full lengths"],
    specs: {
      sizes: "25×25×3 mm to 100×100×10 mm",
      grade: "IS 2062 E250 Mild Steel",
      supply: "6 m (20 ft) • Piece or Kg",
    },
  },
  {
    id: "channels",
    name: "Channels",
    tagline: "Strong C-sections that carry the load",
    description:
      "Channels for sheds, purlins, staircases and machine bases, with straight edges and true dimensions.",
    tags: ["All standard sizes", "Sheds & purlins", "Fabrication ready"],
    specs: {
      sizes: "ISMC 75 to ISMC 250",
      grade: "IS 2062 Structural MS",
      supply: "6 m / 12 m • Length or Tonne",
    },
  },
  {
    id: "pipes",
    name: "Pipes",
    tagline: "Round, square and rectangular",
    description:
      "Steel pipes and hollow sections for railings, structures, scaffolding and plumbing lines.",
    tags: ["Round & square", "MS & GI", "Many thicknesses"],
    specs: {
      sizes: "1/2\" to 6\" NB • 1.2 mm – 6 mm wall",
      grade: "MS Black & Galvanized (GI)",
      supply: "6 m (20 ft) • Length or Bundle",
    },
  },
  {
    id: "round",
    name: "Round Bars",
    tagline: "Smooth solid rounds",
    description:
      "Bright and black round bars for shafts, anchor bolts, grills and general engineering work.",
    tags: ["Solid rounds", "Grills & shafts", "Cut to size"],
    specs: {
      sizes: "6 mm to 50 mm diameter",
      grade: "MS Black & Bright Drawn",
      supply: "6 m • Cut-to-size or Kg",
    },
  },
  {
    id: "square",
    name: "Square Bars",
    tagline: "Solid squares with sharp edges",
    description:
      "Square bars for gates, window grills, railings and ornamental fabrication.",
    tags: ["Solid squares", "Gates & grills", "Cut to size"],
    specs: {
      sizes: "8 mm to 32 mm square",
      grade: "Mild Steel (IS 2062)",
      supply: "6 m • Piece or Kg",
    },
  },
  {
    id: "wire",
    name: "Wires",
    tagline: "Binding wire in ready coils",
    description:
      "Soft binding wire that ties rebar quickly and holds tight, plus GI wire for fencing and general use.",
    tags: ["Binding wire", "GI wire", "Coils of any weight"],
    specs: {
      sizes: "18G, 20G Binding • 8G–16G GI",
      grade: "Annealed Black & Hot-Dip GI",
      supply: "25 kg / 50 kg Coils or Loose Kg",
    },
  },
  {
    id: "nails",
    name: "Nails",
    tagline: "Sharp, straight, strong",
    description:
      "Wire nails for shuttering, carpentry and roofing, sold by the kilo or by the carton.",
    tags: ["All lengths", "Shuttering & carpentry", "Kilo or carton"],
    specs: {
      sizes: "1\" to 6\" (10G – 14G)",
      grade: "Hard-Drawn MS Wire Nails",
      supply: "Per Kg or 25 kg / 50 kg Carton",
    },
  },
];

export const moreProducts = [
  "MS Plates",
  "Sheets",
  "Flats",
  "Beams & Joists",
  "GI Pipes",
  "Welded Mesh",
  "Roofing Sheets",
  "Fasteners",
];
