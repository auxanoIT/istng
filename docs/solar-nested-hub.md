# Solar hub and nested article routes

This supersedes the initial flat-article approach in the first solar editorial migration.

## Approved structure
- Hub: /resources/insights/solar-energy
- Overview card first: /resources/insights/solar-energy/solar-guide-basic-overview
- Eleven remaining article cards: /resources/insights/solar-energy/{Sanity article slug}
- Every card has a relevant 16:9 WebP cover stored in the client's Sanity dataset.

The topic hub shows the main overview followed by the article grid, without requiring visitors to open intermediate category cards. Optional existing category pages remain available for contextual navigation.

## Editing in Sanity
Choose Main Service Topic, edit the article Slug, select its Cover Image and mark the overview as Main Guide for This Hub. The route helper uses the topic and slug, not hardcoded article names. On a slug change, record its former slug in Previous Article Slugs to preserve incoming links. The migration records the complete guide's old long slug there. Flat legacy links redirect to the current nested article address.

All card links, article canonicals, schema URLs, related-reading links and sitemap records use the same route helper. The two-segment route serves a matching article first, then an optional existing category hub. Other resource types retain their routes.

## Images
Eleven original conceptual cover photos generated with the built-in image-generation tool: specific scenes for panels, hybrid equipment, quotations, energy comparisons, installer selection, household assessment, inverter selection, battery storage, installation, maintenance and rainy-season output. No invented project evidence, claims or text overlays. Nigerian people used in people-focused scenes. Original overview cover retained.

Each generated chapter image was converted to 1600x900 WebP at quality 76; the existing overview cover was converted to WebP at quality 78. Twelve assets total, approximately 1.4 MB combined; individual assets approximately 71–157 KB. Images are hosted in Sanity, not added to the code repository. The frontend keeps responsive image sizing and below-fold lazy loading.

Source PNGs remain in the generated-images directory; WebP copies, prompt scene mapping, publication backups and uploaded asset IDs are in C:/Users/ADMIN/Documents/Codex/solar-cluster-work. No tokens or credentials are stored in those deliverables.
