import type { CaseStudy, ServiceNavMedia } from "@/lib/types";

const image = (name: string, alt: string): ServiceNavMedia => ({ src: `/image/case-studies/integrated/austin/${name}.webp`, alt });
const magodo = image("magodo-must-12kva", "MUST inverter and lithium battery at the Magodo Phase 1 residence");
const sunshine = image("sunshine-must-6kva", "MUST 6 kVA inverter beside the 5 kWh lithium battery at Sunshine Estate");
const seminar = image("seminar-backup", "Blue Eastman inverter above the two dry-cell batteries for seminar equipment");

export const austinCaseStudyMedia: Record<string, Partial<CaseStudy>> = {
  "auxano-office-15kwh-lithium-battery-installation": {
    image: image("auxano-office", "MUST 15 kWh lithium battery and Felicity MPPT charging equipment at the Auxano office"), imageFit: "contain",
  },
  "jinko-solar-panel-expansion-8kw-hybrid-system": {
    image: image("jinko-expansion-front", "Jinko solar panels added to the rooftop array for the 8 kW hybrid system"),
    gallery: [image("jinko-expansion-angle", "Second view of the expanded rooftop solar array")],
  },
  "6kw-hybrid-solar-48v-tubular-battery-installation": {
    image: image("six-kw-inverter", "Wall-mounted 6 kW hybrid inverter at the tubular battery solar installation"), imageFit: "contain",
    gallery: [image("six-kw-jinko-panels", "Six 620 W Jinko panels on the roof"), image("six-kw-tubular-batteries", "Four tubular batteries arranged on a rack in the 48 V installation")],
  },
  "eastman-inverter-backup-seminar-equipment": {
    image: seminar, imageFit: "contain",
    video: {
      src: "https://res.cloudinary.com/dnqn2cs4e/video/upload/f_mp4,q_auto:good,vc_h264/seminar-backup-original_mvrzbq.mp4",
      title: "Eastman inverter and two-battery installation for seminar equipment",
      poster: seminar, aspectRatio: "9/16",
    },
  },
  "sunshine-estate-itel-must-lithium-inverter-installations": {
    image: sunshine,
    gallery: [image("sunshine-itel-8-5kva", "itel 8.5 kVA inverter above a MUST 15 kWh battery at a separate Sunshine Estate residence")],
    video: {
      src: "https://res.cloudinary.com/dnqn2cs4e/video/upload/f_mp4,q_auto:good,vc_h264/sunshine-must-6kva-original_kuvhzt.mp4",
      title: "Sunshine Estate MUST inverter and lithium battery installation",
      poster: sunshine, aspectRatio: "16/9",
    },
  },
  "magodo-phase-one-residential-solar-installation-lagos": {
    image: magodo, imageFit: "contain", gallery: [],
    video: {
      src: "https://res.cloudinary.com/dnqn2cs4e/video/upload/f_mp4,q_auto:good,vc_h264/magodo-must-12kva-original_wsothb.mp4",
      title: "Magodo Phase 1 MUST inverter and battery installation",
      poster: magodo, aspectRatio: "9/16",
    },
  },
  "piggytech-server-room-office-battery-backup-lagos": {
    image: image("piggyvest-must-power-room", "MUST 12 kVA inverter and two 15 kWh lithium batteries at the PiggyVest power room in Victoria Island"), imageFit: "contain", gallery: [],
  },
};
