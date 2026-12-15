import { z } from "zod";

export const devices = [
  "Lighting",
  "Fans",
  "Television",
  "Air conditioner",
  "Refrigerator",
  "Deep freezer",
  "Laptop",
  "Desktop computer",
  "Water pump",
  "Washing machine",
  "Microwave",
  "Electric iron",
  "CCTV cameras",
  "Internet router",
  "Office equipment",
  "Industrial equipment",
] as const;
export const options = {
  backup: [
    "Under 4 hours",
    "4–8 hours",
    "8–12 hours",
    "12–24 hours",
    "Not sure yet",
  ],
  usage: ["Daytime", "Night-time", "Day and night", "Not sure yet"],
  property: [
    "Bungalow",
    "Duplex",
    "Flat / Apartment",
    "Detached house",
    "Office building",
    "Shop / Retail outlet",
    "Warehouse",
    "Factory",
    "Other",
  ],
  contact: ["Phone call", "WhatsApp", "Email"],
};
export const capacity = [
  "1 HP",
  "1.5 HP",
  "2 HP",
  "2.5 HP",
  "3 HP or more",
  "Mixed sizes",
  "Not sure yet",
];
export function floors(levels: number) {
  return [
    ...Array.from({ length: levels }, (_, i) =>
      i ? "Floor " + i : "Ground floor",
    ),
    "Entire building",
    "Multiple floors",
    "Other",
  ];
}
const choice = (values: string[]) =>
  z.string().refine((v) => values.includes(v));
const line = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .regex(/^[^\r\n]+$/);
export const solarSchema = z
  .object({
    appliances: z
      .array(
        z
          .object({
            name: z.enum([...devices, "Other"]),
            custom: z
              .string()
              .trim()
              .max(80)
              .regex(/^[^\r\n]*$/),
            quantity: z.number().int().min(1).max(999),
            rating: z
              .string()
              .trim()
              .max(40)
              .regex(/^[^\r\n]*$/),
          })
          .refine(
            (a) =>
              (a.name !== "Other" || !!a.custom) &&
              (a.name !== "Air conditioner" || capacity.includes(a.rating)),
          ),
      )
      .max(40),
    help: z.boolean(),
    backup: choice(options.backup),
    usage: choice(options.usage),
    state: line,
    area: line,
    property: choice(options.property),
    levels: z.number().int().min(1).max(200),
    occupied: line,
    contact: choice(options.contact),
  })
  .refine((s) => s.help || s.appliances.length > 0)
  .refine(
    (s) =>
      (s.property !== "Bungalow" || s.levels === 1) &&
      (s.levels === 1
        ? s.occupied === "Ground floor"
        : floors(Math.min(200, Math.max(0, s.levels))).includes(s.occupied)),
  );

export type Solar = z.infer<typeof solarSchema>;
export const emptySolar: Solar = {
  appliances: [],
  help: false,
  backup: "",
  usage: "",
  state: "",
  area: "",
  property: "",
  levels: 0,
  occupied: "",
  contact: "Phone call",
};

export function solarSummary(s: Solar) {
  return [
    "Solar project assessment",
    "Preferred contact: " + s.contact,
    "Location: " + s.area + ", " + s.state,
    "Property: " + s.property,
    "Floors including ground: " + s.levels,
    "Occupancy: " + s.occupied,
    "Backup duration: " + s.backup,
    "Usage: " + s.usage,
    "Appliances:",
    ...s.appliances.map(
      (a) =>
        a.quantity +
        " × " +
        (a.name === "Other" ? a.custom : a.name) +
        (a.rating ? " (" + a.rating + ")" : ""),
    ),
    ...(s.help ? ["Customer needs help identifying loads."] : []),
  ].join("\n");
}
