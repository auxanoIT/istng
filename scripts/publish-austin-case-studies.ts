import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { integratedCaseStudies } from "../data/integrated-case-studies";
import { austinCaseStudyMedia } from "../data/austin-case-study-media";
import records from "../data/austin-case-studies.json";
import type { ServiceNavMedia } from "../lib/types";

async function main() {
  const client = getCliClient({ apiVersion: "2025-02-19" });
  if (client.config().projectId !== "wfht8407" || client.config().dataset !== "production") throw new Error("Unexpected Sanity dataset");
  const apply = process.argv.includes("--apply");
  const existing = await client.fetch<{ _id: string; _rev: string; slug?: string }[]>('*[_type == "caseStudy"]{_id,_rev,"slug":slug.current}');
  const assets = new Map<string, string>();
  async function upload(photo: ServiceNavMedia, key?: string) {
    if (!photo.src.startsWith("/image/case-studies/integrated/austin/")) throw new Error("Unexpected source image");
    let reference = assets.get(photo.src);
    if (!reference) {
      const filename = path.join(process.cwd(), "public", photo.src);
      reference = (await client.assets.upload("image", createReadStream(filename), { filename: path.basename(filename) }))._id;
      assets.set(photo.src, reference);
    }
    return { _type: "image", ...(key ? { _key: key } : {}), asset: { _type: "reference", _ref: reference }, alt: photo.alt };
  }
  const keyed = <T extends object>(values: T[] | undefined, type = "object") => values?.map((value, index) => ({ ...value, _type: type, _key: `item-${index}` }));
  for (const slug of Object.keys(austinCaseStudyMedia)) {
    const project = integratedCaseStudies.find(record => record.slug === slug);
    if (!project?.image) throw new Error(`Missing source ${slug}`);
    if (existing.some(document => document._id.startsWith("drafts.") && document.slug === slug)) throw new Error(`Preserve editorial draft: ${slug}`);
    const previous = existing.find(document => document.slug === slug);
    const isNew = records.some(record => record.slug === slug);
    if (isNew && previous) { console.log(`Preserved existing case study: ${slug}`); continue; }
    if (!isNew && !previous) throw new Error(`Missing existing case study: ${slug}`);
    if (!apply) { console.log(`${isNew ? "Create case study" : "Update confirmed media only"}: ${slug}`); continue; }
    const gallery = [];
    for (const [index, photo] of (project.gallery ?? []).entries()) gallery.push(await upload(photo, `photo-${index}`));
    const video = project.video ? { _type: "object", ...project.video, poster: project.video.poster ? await upload(project.video.poster) : undefined } : undefined;
    const media = { heroImage: await upload(project.image), gallery, imageFit: project.imageFit ?? "cover", imageCaption: "", imageIsIllustrative: false, textOnly: false, ...(video ? { video } : {}) };
    if (isNew) {
      const fields = Object.fromEntries(Object.entries(project).filter(([key]) => !["image", "video", "gallery"].includes(key)));
      await client.createIfNotExists({
        ...fields, ...media, _id: `integrated-project-${slug}`, _type: "caseStudy", slug: { _type: "slug", current: slug },
        metrics: keyed(project.metrics, "metric"), specifications: keyed(project.specifications), relatedServiceLinks: keyed(project.relatedServiceLinks),
      });
    } else {
      await client.patch(previous!._id).ifRevisionId(previous!._rev).set(media).commit();
    }
    console.log(`${isNew ? "Created" : "Updated media"}: ${slug}`);
  }
}
main().catch(error => { console.error(error instanceof Error ? error.message : "Case study update failed"); process.exitCode = 1; });
