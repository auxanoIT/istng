# Austin installation records

Source reviewed in the installed WhatsApp application: the Austin Bliss @ Auxano conversation, starting at the owner's project-detail request on 3 December 2026 and continuing through the supplied installation messages on 9 December. Message dates are evidence dates, not installation completion dates. Originals were downloaded and retained locally. No outgoing messages were sent.

## New case studies

| Page slug | Confirmed scope |
| --- | --- |
| auxano-office-15kwh-lithium-battery-installation | Auxano office; MUST 15 kWh lithium battery; Felicity MPPT controller |
| jinko-solar-panel-expansion-8kw-hybrid-system | Six new 620 W Jinko panels added to four existing panels; ten panels after expansion; 8 kW inverter; 15 kWh battery |
| 6kw-hybrid-solar-48v-tubular-battery-installation | 6 kW hybrid inverter; six 620 W Jinko panels; 48 V tubular battery bank |
| sunshine-estate-itel-must-lithium-inverter-installations | Two separate homes: itel 8.5 kVA + MUST 15 kWh; MUST 6 kVA transformerless + MUST 5 kWh |
| eastman-inverter-backup-seminar-equipment | Eastman 2,200 W / 24 V inverter; two dry-cell batteries; intended loads: 55-inch Hisense TV, projector, desktop computer |

The two new Sunshine systems differ from the configurations in the earlier installation register. They have a separate page, with no invented completion dates or panel capacities. The expansion and 6 kW projects have no supplied client name or location, so these remain unspecified. Their residential/commercial environment is also unconfirmed.

## Confirmed media corrections

- Magodo Phase 1, Isheri: photograph and 50-second video of the MUST 12 kVA inverter and MUST 15 kWh battery. Replace the prior relatable lead photo; preserve the existing case-study copy and recorded PV specification.
- PiggyVest / PiggyTech, Victoria Island: photograph of the MUST 12 kVA power-room inverter and two MUST 15 kWh batteries. Replace the prior illustrative lead. The image does not show the separate 10 kVA server-room installation.
- Sunshine video: the 23-second clip matches the MUST 6 kVA / 5 kWh installation, rather than the blue-wall itel system.
- The approximately one-second seminar video is included on the Eastman case study alongside its photographic preview, following the owner's request to include the final clip.

## Media and publishing

Eleven original photographs were converted to WebP without enlarging or regenerating the installed equipment. Preserve the visible equipment and site conditions. Portrait images use `imageFit: contain` so the full inverter and battery remain visible. Supporting originals are stored in the Sanity gallery field for editorial use; the previously removed public photo-gallery section remains absent.

The three installation videos are stored in the existing authorised Cloudinary environment. Delivery requests H.264 MP4 with automatic quality. Native controls, an image poster and `preload="none"` avoid downloading videos during initial page load; videos do not autoplay. No extra video player library is loaded.

The owner's follow-up confirmed that the photographed PiggyVest power-room inverter is transformer-based, while the Magodo Phase 1 Isheri inverter is transformerless. These distinctions and MUST battery branding are stated explicitly in the case-study text and specifications.

`scripts/sync-austin-confirmed-details.ts` applies that narrowly scoped follow-up: confirmed equipment descriptions on PiggyTech and Magodo, plus the final Eastman video. It defaults to a dry run and checks revisions and editorial drafts before updates.

`scripts/publish-austin-case-studies.ts` defaults to a dry run. Append `--apply` through Sanity CLI to create the five missing records and update only the confirmed media on Magodo and PiggyTech. It refuses a different dataset, preserves existing new-page editorial content, checks revisions on existing records, and stops when a matching editorial draft exists. The embedded Studio exposes image framing, video URL, poster and orientation.

The case-study template supplies unique metadata, canonical URLs, Article and BreadcrumbList JSON-LD, crawlable related service cards and automatic sitemap inclusion. No FAQs, savings estimates, runtime guarantees, testimonials or fabricated completion dates were added.
