"use client";

import { useState } from "react";

/** Mostra os primeiros parágrafos e abre o resto ali mesmo, sem sair da página. */
export default function ExpandableBody({ paragraphs }: { paragraphs: string[] }) {
  const [open, setOpen] = useState(false);
  const cut = paragraphs.length > 3;
  const shown = cut && !open ? paragraphs.slice(0, 2) : paragraphs;
  return (
    <>
      <div className="body">
        {shown.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {cut && !open && (
        <button type="button" className="more" onClick={() => setOpen(true)}>
          continuar lendo
        </button>
      )}
    </>
  );
}
