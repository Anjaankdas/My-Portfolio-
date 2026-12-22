import { getFile } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

/** Serves uploaded CV PDFs / project images stored as D1 BLOBs.
 *  Ids are unguessable; content is immutable per id. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(id)) return new Response("Not found", { status: 404 });
  const file = await getFile(id);
  if (!file) return new Response("Not found", { status: 404 });
  const data = file.data instanceof Uint8Array ? file.data : new Uint8Array(file.data);
  const disposition =
    file.kind === "cv"
      ? `attachment; filename="${file.filename.replace(/"/g, "")}"`
      : `inline; filename="${file.filename.replace(/"/g, "")}"`;
  return new Response(data as BodyInit, {
    headers: {
      "Content-Type": file.content_type,
      "Content-Length": String(data.byteLength),
      "Content-Disposition": disposition,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
