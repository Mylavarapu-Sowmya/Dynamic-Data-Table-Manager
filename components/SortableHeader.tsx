'use client';
import React from 'react';

interface SortableHeaderProps {
  id: string;
  children: React.ReactNode;
}

// Placeholder for a draggable header, can integrate with drag-and-drop library if needed
export default function SortableHeader({ id, children }: SortableHeaderProps) {
  return <div data-id={id}>{children}</div>;
}
