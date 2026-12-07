import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { X, Trash2, Send, PenLine, RefreshCw } from "lucide-react";
import {
  useListMemories,
  getListMemoriesQueryKey,
  useCreateMemory,
  useDeleteMemory,
  getGetMemorySummaryQueryKey,
} from "@workspace/api-client-react";
import type { Memory } from "@workspace/api-client-react";
import { chapterById, allChapters, type Chapter } from "@/lib/story";
import { scenes } from "@/components/scene-registry";

function useAuthor() {
  const [author, setAuthor] = useState(() => localStorage.getItem("story-author") || "Munnu");
  useEffect(() => { localStorage.setItem("story-author", author); }, [author]);
  return [author, setAuthor] as const;
}

function fmt(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function Sheet({ open, onClose, children, testId }: { open: boolean; onClose: () => void; children: ReactNode; testId: string }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            className="absolute inset-0 bg-[hsl(var(--ink)/0.55)]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            data-testid={testId}
            className="relative w-full sm:max-w-md max-h-[88dvh] overflow-y-auto bg-card sticker rounded-t-[28px] sm:rounded-[28px] pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => { if (info.offset.y > 110) onClose(); }}
          >
            <div className="sticky top-0 z-10 bg-card pt-2.5 pb-1 flex justify-center">
              <div className="h-1.5 w-12 rounded-full bg-[hsl(var(--ink)/0.25)]" />
            </div>
            <button
              data-testid="button-close-sheet"
              onClick={onClose}
              className="absolute right-3 top-3 z-20 h-9 w-9 rounded-full bg-sun sticker-sm grid place-items-center active:scale-90 transition-transform"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={3} />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function NoteCard({ m, onDelete, deleting }: { m: Memory; onDelete: () => void; deleting: boolean }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: m.id % 2 ? -0.8 : 0.8 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative bg-[#FFF6C9] sticker-sm rounded-2xl px-4 pt-3 pb-2"
      data-testid={`card-memory-${m.id}`}
    >
      <p className="font-hand text-[22px] leading-6 whitespace-pre-wrap break-words" data-testid={`text-memory-${m.id}`}>{m.text}</p>
      <div className="mt-2 flex items-center justify-between text-xs font-bold text-muted-foreground">
        <span>— {m.author} · {fmt(m.createdAt)}</span>
        {confirm ? (
          <span className="flex gap-2">
            <button data-testid={`button-confirm-delete-${m.id}`} disabled={deleting} onClick={onDelete} className="text-destructive font-extrabold">{deleting ? "Removing…" : "Remove"}</button>
            <button data-testid={`button-cancel-delete-${m.id}`} onClick={() => setConfirm(false)}>Keep</button>
          </span>
        ) : (
          <button data-testid={`button-delete-memory-${m.id}`} onClick={() => setConfirm(true)} aria-label="Delete note" className="p-1 -m-1 active:scale-90">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </motion.li>
  );
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: getListMemoriesQueryKey() });
    qc.invalidateQueries({ queryKey: getGetMemorySummaryQueryKey() });
  };
}

function Skeleton() {
  return (
    <div className="space-y-3">
      {[0, 1].map((i) => <div key={i} className="h-20 rounded-2xl bg-muted animate-pulse" />)}
    </div>
  );
}

export function CheckpointSheet({ chapter, onClose }: { chapter: Chapter | null; onClose: () => void }) {
  const checkpointId = chapter?.id ?? "";
  const [author, setAuthor] = useAuthor();
  const [text, setText] = useState("");
  const [editName, setEditName] = useState(false);
  const invalidate = useInvalidate();
  const list = useListMemories({ checkpointId }, { query: { enabled: !!checkpointId, queryKey: getListMemoriesQueryKey({ checkpointId }) } });
  const create = useCreateMemory();
  const del = useDeleteMemory();

  useEffect(() => { setText(""); }, [checkpointId]);

  const submit = () => {
    const t = text.trim();
    if (!t || !checkpointId) return;
    create.mutate(
      { data: { checkpointId, author: author.trim().slice(0, 40) || "Munnu", text: t.slice(0, 4000) } },
      { onSuccess: () => { setText(""); invalidate(); } },
    );
  };

  const Scene = chapter ? scenes[chapter.scene] : null;
  const accent = chapter?.side === "bubbu" ? "bg-bub" : chapter?.side === "munnu" ? "bg-mun" : "bg-sun";

  return (
    <Sheet open={!!chapter} onClose={onClose} testId="sheet-checkpoint">
      {chapter && (
        <div className="px-5 pt-1">
          <div className="w-40 mx-auto -rotate-2">{Scene && <Scene />}</div>
          <div className="mt-3 flex justify-center">
            <span className={`${accent} text-white sticker-sm rounded-full px-3 py-0.5 text-xs font-extrabold tracking-wide`}>{chapter.year}</span>
          </div>
          <h3 className="font-display text-[28px] leading-8 font-extrabold text-center mt-2" data-testid="text-checkpoint-title">{chapter.title}</h3>
          <p className="text-center text-sm text-muted-foreground font-semibold mt-1">What really happened here? Tell Bubbu everything.</p>

          <div className="mt-4 bg-cream sticker-sm rounded-2xl p-3">
            <textarea
              data-testid="input-memory-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={4000}
              rows={4}
              placeholder="The funny part, the real date, what you were wearing, what he got wrong…"
              className="w-full resize-none bg-transparent outline-none font-hand text-[22px] leading-6 placeholder:text-[hsl(var(--ink)/0.35)]"
            />
            <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-dashed border-[hsl(var(--ink)/0.2)]">
              {editName ? (
                <input
                  data-testid="input-author"
                  autoFocus
                  value={author}
                  maxLength={40}
                  onChange={(e) => setAuthor(e.target.value)}
                  onBlur={() => setEditName(false)}
                  className="min-w-0 flex-1 bg-white rounded-lg px-2 py-1 text-sm font-bold sticker-sm"
                />
              ) : (
                <button data-testid="button-edit-author" onClick={() => setEditName(true)} className="flex items-center gap-1 text-sm font-bold text-muted-foreground">
                  <PenLine className="h-3.5 w-3.5" /> as <span className="text-foreground underline decoration-mun decoration-2 underline-offset-2">{author || "Munnu"}</span>
                </button>
              )}
              <motion.button
                whileTap={{ scale: 0.9, rotate: -4 }}
                data-testid="button-save-memory"
                disabled={!text.trim() || create.isPending}
                onClick={submit}
                className="shrink-0 flex items-center gap-1.5 bg-mun text-white font-extrabold rounded-full px-4 py-2 sticker-sm disabled:opacity-50"
              >
                <Send className="h-4 w-4" /> {create.isPending ? "Saving" : "Pin it"}
              </motion.button>
            </div>
            {create.isError && <p className="text-destructive text-xs font-bold mt-2">That didn't stick. Try once more?</p>}
          </div>

          <div className="mt-5 mb-2">
            <h4 className="font-display text-lg font-bold mb-2">Pinned here</h4>
            {list.isLoading ? <Skeleton /> : list.isError ? (
              <button data-testid="button-retry-memories" onClick={() => list.refetch()} className="w-full text-sm font-bold bg-muted rounded-2xl p-4 flex items-center justify-center gap-2">
                <RefreshCw className="h-4 w-4" /> Couldn't load. Tap to retry.
              </button>
            ) : !list.data?.length ? (
              <div className="text-center rounded-2xl border-2 border-dashed border-[hsl(var(--ink)/0.25)] p-5">
                <p className="font-hand text-2xl">This page is still blank.</p>
                <p className="text-xs font-semibold text-muted-foreground">Be the first scribble.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                <AnimatePresence>
                  {list.data.map((m) => (
                    <NoteCard key={m.id} m={m} deleting={del.isPending && del.variables?.id === m.id}
                      onDelete={() => del.mutate({ id: m.id }, { onSuccess: invalidate })} />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      )}
    </Sheet>
  );
}

export function AllMemoriesSheet({ open, onClose, onJump }: { open: boolean; onClose: () => void; onJump: (c: Chapter) => void }) {
  const list = useListMemories(undefined, { query: { enabled: open, queryKey: getListMemoriesQueryKey() } });
  const del = useDeleteMemory();
  const invalidate = useInvalidate();

  const groups = allChapters
    .map((c) => ({ c, items: (list.data ?? []).filter((m) => m.checkpointId === c.id) }))
    .filter((g) => g.items.length);
  const orphans = (list.data ?? []).filter((m) => !chapterById(m.checkpointId));

  return (
    <Sheet open={open} onClose={onClose} testId="sheet-all-memories">
      <div className="px-5 pt-1">
        <h3 className="font-display text-[28px] font-extrabold leading-8 pr-10">The margin notes</h3>
        <p className="text-sm font-semibold text-muted-foreground">Every scribble Munnu has left in this book.</p>
        <div className="mt-4 space-y-6 mb-2">
          {list.isLoading ? <Skeleton /> : list.isError ? (
            <button data-testid="button-retry-all" onClick={() => list.refetch()} className="w-full text-sm font-bold bg-muted rounded-2xl p-4 flex items-center justify-center gap-2">
              <RefreshCw className="h-4 w-4" /> Couldn't load. Tap to retry.
            </button>
          ) : !groups.length && !orphans.length ? (
            <div className="text-center rounded-2xl border-2 border-dashed border-[hsl(var(--ink)/0.25)] p-6">
              <p className="font-hand text-2xl">No notes yet.</p>
              <p className="text-xs font-semibold text-muted-foreground">Tap any chapter dot to start writing.</p>
            </div>
          ) : (
            <>
              {groups.map(({ c, items }) => (
                <section key={c.id}>
                  <button data-testid={`button-jump-${c.id}`} onClick={() => onJump(c)} className="flex items-baseline gap-2 mb-2 text-left">
                    <span className="text-xs font-extrabold text-mun">{c.year}</span>
                    <span className="font-display text-lg font-bold underline decoration-sun decoration-4 underline-offset-[-1px]">{c.title}</span>
                  </button>
                  <ul className="space-y-3">
                    <AnimatePresence>
                      {items.map((m) => (
                        <NoteCard key={m.id} m={m} deleting={del.isPending && del.variables?.id === m.id}
                          onDelete={() => del.mutate({ id: m.id }, { onSuccess: invalidate })} />
                      ))}
                    </AnimatePresence>
                  </ul>
                </section>
              ))}
              {orphans.length > 0 && (
                <section>
                  <h4 className="font-display text-lg font-bold mb-2">Loose pages</h4>
                  <ul className="space-y-3">
                    {orphans.map((m) => (
                      <NoteCard key={m.id} m={m} deleting={del.isPending && del.variables?.id === m.id}
                        onDelete={() => del.mutate({ id: m.id }, { onSuccess: invalidate })} />
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </Sheet>
  );
}
