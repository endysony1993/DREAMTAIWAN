import React from 'react';
import { marked } from 'marked';

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: marked(content) }} />
  );
}
