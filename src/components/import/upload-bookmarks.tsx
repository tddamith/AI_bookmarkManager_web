"use client";

import { useId, useState } from "react";
import { importLog, startPipeline } from "@/components/import/use-sync-status";
import { parseBookmarksHtml } from "@/lib/bookmarks-file";

const BATCH = 500;

async function put(body: unknown) {
  importLog("upload → PUT /api/sync/library", Object.keys(body as object).join(","));
  const res = await fetch("/api/sync/library", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { message?: string }).message ?? "Upload failed.");
}

/**
 * Reads an exported bookmarks file in the browser and sends it to the sync API in batches.
 * `offer` says whether to invite a new upload. The box also stays while its own upload runs or has an error to show: the upload
 * itself moves the import to "importing", which must not remove the component that is doing the work.
 */
export function UploadBookmarks({ offer }: { offer: boolean }) {
  const id = useId();
  const [state, setState] = useState<{ busy: boolean; message?: string }>({ busy: false });

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) return setState({ busy: false, message: "That file is too large (25 MB max)." });
    setState({ busy: true });
    try {
      importLog("file chosen:", file.name, `${Math.round(file.size / 1024)} KB`);
      const { folders, bookmarks } = parseBookmarksHtml(await file.text());
      importLog("file parsed:", `${bookmarks.length} bookmarks, ${folders.length} folders`);
      if (!bookmarks.length) return setState({ busy: false, message: "We couldn't find any bookmarks in that file. Export them as HTML and try again." });
      await put({ folders, import: { total: bookmarks.length, stage: 0, status: "importing" } });
      const names = new Map(folders.map((f) => [f.id, f.name]));
      for (let i = 0; i < bookmarks.length; i += BATCH) {
        await put({ bookmarks: bookmarks.slice(i, i + BATCH).map((b) => ({ ...b, folderName: b.folderId ? names.get(b.folderId) : null })), import: { stage: i + BATCH >= bookmarks.length ? 1 : 0 } });
      }
      // Saved. "idle" hands the library to the server pipeline (duplicates → folders → tags and summaries), which this page
      // follows. If it can't be started now, the page's status polling starts it.
      await put({ import: { status: "idle" } });
      await startPipeline("upload");
      importLog("upload finished; sorting continues on the server");
      setState({ busy: false });
    } catch (e) {
      const reason = e instanceof Error ? e.message : "Upload failed.";
      setState({ busy: false, message: `${reason} When you choose the file again, bookmarks already saved are skipped.` });
    }
  }

  if (!offer && !state.busy && !state.message) return null;

  return (
    <div className="flex flex-col gap-2 border border-ink p-5">
      <label htmlFor={id} className="text-[17px]">Or upload a bookmarks file</label>
      <p className="text-sm text-ink-muted">Exported from Chrome, Edge, Brave, Firefox or Safari as HTML.</p>
      <input
        id={id}
        type="file"
        accept=".html,.htm,text/html"
        disabled={state.busy}
        onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }}
        className="text-sm file:mr-3 file:h-10 file:cursor-pointer file:rounded-pill file:border-[1.5px] file:border-ink file:bg-transparent file:px-5 file:text-sm hover:file:bg-white disabled:opacity-50"
      />
      {state.busy && <p className="text-sm" role="status">Uploading… keep this tab open until it finishes.</p>}
      {state.message && <p role="alert" className="border-l-2 border-ink bg-white px-3 py-2 text-sm">{state.message}</p>}
    </div>
  );
}
