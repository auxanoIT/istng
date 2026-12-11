import { getCliClient } from "sanity/cli";

async function main() {
  const client = getCliClient({ apiVersion: "2025-02-19" });
  if (client.config().projectId !== "wfht8407" || client.config().dataset !== "production") throw new Error("Unexpected Sanity dataset");
  const records = await client.fetch<{ _id: string; _rev: string; title: string; imageCaption: string }[]>('*[_type == "caseStudy" && defined(imageCaption)]{_id,_rev,title,imageCaption}');
  const matches = records.filter(record => /\bAI\b|AI.generated/i.test(record.imageCaption));
  for (const record of matches) {
    if (!process.argv.includes("--apply")) { console.log(`Ready to clear image caption: ${record.title}`); continue; }
    await client.patch(record._id).ifRevisionId(record._rev).set({ imageCaption: "" }).commit();
    console.log(`Cleared image caption: ${record.title}`);
  }
  console.log(`${matches.length} matching captions. Image provenance flags and source notes remain intact.`);
}
main().catch(error => { console.error(error instanceof Error ? error.message : "Caption update failed"); process.exitCode = 1; });
