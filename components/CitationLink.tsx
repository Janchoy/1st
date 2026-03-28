"use client";

import React from "react";

interface CitationLinkProps {
  id: number;
  onClick: (id: number) => void;
}

export function CitationLink({ id, onClick }: CitationLinkProps) {
  return (
    <button
      onClick={() => onClick(id)}
      className="citation-badge"
      title={`View source ${id}`}
      aria-label={`View source ${id}`}
    >
      {id}
    </button>
  );
}

export function renderWithCitations(
  text: string,
  onCitationClick: (id: number) => void
): React.ReactNode[] {
  const parts = text.split(/(\[\d+\])/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (match) {
      return (
        <CitationLink key={i} id={parseInt(match[1])} onClick={onCitationClick} />
      );
    }
    return <span key={i}>{part}</span>;
  });
}
