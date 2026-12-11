import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { integratedCaseStudies } from "../data/integrated-case-studies";

async function main() {
  const client = getCliClient({ apiVersion: "2025-02-19" });
  if (client.config().projectId !== "wfht8407" || client.config().dataset !== "production") throw new Error("Unexpected Sanity dataset");
  const textSlugs = ["piggytech-server-room-office-battery-backup-lagos", "magodo-phase-one-residential-solar-installation-lagos"];
  const videoSlug = "eastman-inverter-backup-seminar-equipment";
  for (const slug of [...textSlugs, videoSlug]) {
    const id = `integrated-project-${slug}`;
    if (await client.getDocument(`drafts.${id}`)) throw new Error(`Preserve editorial draft: ${slug}`);
    const previous = await client.getDocument<{ _id: string; _rev: string; slug: { current: string } }>(id);
    const record = integratedCaseStudies.find(project => project.slug === slug);
    if (!previous || previous.slug.current !== slug || !record) throw new Error(`Missing case study: ${slug}`);
    if (!process.argv.includes("--apply")) { console.log(`Ready: ${slug}`); continue; }
    if (textSlugs.includes(slug)) {
      await client.patch(id).ifRevisionId(previous._rev).set({
        summary: record.summary, solutionNarrative: record.solutionNarrative, solution: record.solution, location: record.location,
        specifications: record.specifications?.map((value, index) => ({ ...value, _type: "object", _key: `item-${index}` })),
      }).commit();
      console.log(`Updated confirmed equipment details: ${slug}`);
    } else {
      const video = record.video;
      if (!video?.poster || !video.src.includes("/seminar-backup-original_mvrzbq.mp4")) throw new Error("Unexpected video source");
      const filename = path.join(process.cwd(), "public", video.poster.src);
      const poster = await client.assets.upload("image", createReadStream(filename), { filename: path.basename(filename) });
      await client.patch(id).ifRevisionId(previous._rev).set({ video: {
        ...video, _type: "object", poster: { _type: "image", asset: { _type: "reference", _ref: poster._id }, alt: video.poster.alt },
      } }).commit();
      console.log(`Added final installation video: ${slug}`);
    }
  }
}
main().catch(error => { console.error(error instanceof Error ? error.message : "Update failed"); process.exitCode = 1; });
