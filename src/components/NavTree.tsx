"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { TreeNode } from "@/lib/nav-tree";

const STORE_KEY = "ce-tree-open";

type Flat = { node: TreeNode; parent: string | null; depth: number };

function flatten(nodes: TreeNode[], parent: string | null = null, depth = 0, out: Record<string, Flat> = {}) {
  for (const n of nodes) {
    out[n.id] = { node: n, parent, depth };
    if (n.children) flatten(n.children, n.id, depth + 1, out);
  }
  return out;
}

/**
 * Collapsible sidebar tree (disclosure pattern). The label links; the chevron only toggles.
 * Arrow keys move through the visible items, Right expands, Left collapses or goes to the parent.
 * Open state persists in sessionStorage; the active item's ancestors always open.
 */
export default function NavTree({ nodes, pathname }: { nodes: TreeNode[]; pathname: string }) {
  const flat = useMemo(() => flatten(nodes), [nodes]);
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState<Set<string>>(() => {
    // Start with the current page's ancestors open (same on the server and the client).
    const init = new Set<string>();
    for (const [id, f] of Object.entries(flat)) {
      if (f.node.href.split("#")[0] !== pathname) continue;
      let cur = f.parent;
      while (cur) {
        init.add(cur);
        cur = flat[cur]?.parent ?? null;
      }
    }
    return init;
  });
  const [focusId, setFocusId] = useState<string | null>(null);
  const rootRef = useRef<HTMLElement>(null);

  // Active item: a hash child when the URL carries its hash, otherwise the exact path.
  const activeId = useMemo(() => {
    let byPath: string | null = null;
    for (const [id, f] of Object.entries(flat)) {
      const [p, h] = f.node.href.split("#");
      if (p !== pathname) continue;
      if (h) {
        if (hash === `#${h}`) return id;
      } else byPath = id;
    }
    return byPath;
  }, [flat, pathname, hash]);

  const ancestors = useCallback(
    (id: string | null) => {
      const out: string[] = [];
      let cur = id ? flat[id]?.parent : null;
      while (cur) {
        out.push(cur);
        cur = flat[cur]?.parent ?? null;
      }
      return out;
    },
    [flat],
  );

  // Restore saved state before the first paint (the server render only knows the active ancestors).
  useLayoutEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]") as string[];
      setOpen((prev) => new Set([...prev, ...saved.filter((id) => flat[id]?.node.children)]));
    } catch {
      /* ignore */
    }
    setHash(window.location.hash);
  }, [flat]);

  // Navigating opens the active item's ancestors.
  // Re-read the hash when the page changes (the URL may settle a frame later).
  useEffect(() => {
    setHash(window.location.hash);
    const id = requestAnimationFrame(() => setHash(window.location.hash));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const anc = ancestors(activeId);
    if (anc.length) setOpen((prev) => (anc.every((a) => prev.has(a)) ? prev : new Set([...prev, ...anc])));
  }, [activeId, ancestors]);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify([...open]));
    } catch {
      /* ignore */
    }
  }, [open]);

  const toggle = (id: string, force?: boolean) =>
    setOpen((prev) => {
      const next = new Set(prev);
      const want = force ?? !next.has(id);
      if (want) next.add(id);
      else next.delete(id);
      return next;
    });

  const focusLink = (id: string) => {
    setFocusId(id);
    requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>(`[data-tree-id="${CSS.escape(id)}"]`)?.focus());
  };
  const visibleIds = () =>
    [...(rootRef.current?.querySelectorAll<HTMLElement>("a[data-tree-id]") ?? [])]
      .filter((el) => !el.closest("[hidden]"))
      .map((el) => el.dataset.treeId as string);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("a[data-tree-id]");
    if (!el || e.altKey || e.ctrlKey || e.metaKey) return;
    const id = el.dataset.treeId as string;
    const f = flat[id];
    const vis = visibleIds();
    const i = vis.indexOf(id);
    const hasKids = !!f.node.children?.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (vis[i + 1]) focusLink(vis[i + 1]);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (vis[i - 1]) focusLink(vis[i - 1]);
        break;
      case "Home":
        e.preventDefault();
        focusLink(vis[0]);
        break;
      case "End":
        e.preventDefault();
        focusLink(vis[vis.length - 1]);
        break;
      case "ArrowRight":
        if (!hasKids) break;
        e.preventDefault();
        if (!open.has(id)) toggle(id, true);
        else focusLink(f.node.children![0].id);
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (hasKids && open.has(id)) toggle(id, false);
        else if (f.parent) focusLink(f.parent);
        break;
      default:
    }
  };

  const tabStop = focusId && flat[focusId] ? focusId : activeId ?? nodes[0]?.id;

  const renderList = (list: TreeNode[], depth: number, groupId?: string) => (
    <ul
      id={groupId}
      className={depth === 0 ? "tree-root" : "tree-group"}
      data-depth={depth}
      hidden={depth > 0 ? !open.has(groupId!.replace(/^tree-g-/, "")) : undefined}
    >
      {list.map((n) => {
        const kids = n.children?.length ? n.children : null;
        const isOpen = !!kids && open.has(n.id);
        const isActive = n.id === activeId;
        const isAncestor = !!activeId && ancestors(activeId).includes(n.id);
        return (
          <li key={n.id} className="tree-item">
            <div className={`tree-row${isActive ? " is-active" : ""}${isAncestor ? " is-ancestor" : ""}`} data-depth={depth}>
              {kids ? (
                <button
                  type="button"
                  className="tree-toggle"
                  tabIndex={-1}
                  aria-expanded={isOpen}
                  aria-controls={`tree-g-${n.id}`}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${n.title}`}
                  onClick={() => toggle(n.id)}
                >
                  <ChevronRight size={16} strokeWidth={2} aria-hidden="true" className="tree-chevron" />
                </button>
              ) : (
                <span className="tree-toggle-spacer" aria-hidden="true" />
              )}
              <Link
                href={n.href}
                data-tree-id={n.id}
                aria-current={isActive ? "page" : undefined}
                tabIndex={tabStop === n.id ? 0 : -1}
                className="tree-link"
                onFocus={() => setFocusId(n.id)}
                onClick={() => {
                  const h = n.href.split("#")[1];
                  setHash(h ? `#${h}` : "");
                }}
              >
                {n.n && <span className="num tree-num">{n.n}</span>}
                <span className="tree-title">{n.title}</span>
              </Link>
            </div>
            {kids && renderList(kids, depth + 1, `tree-g-${n.id}`)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav ref={rootRef} aria-label="Sections" data-tour="sidebar" className="tree mt-8 flex-1" onKeyDown={onKeyDown}>
      {renderList(nodes, 0)}
    </nav>
  );
}
