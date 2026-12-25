import { Fragment, type ReactNode } from 'react';

interface RichTextProps {
  text: string;
}

const BACKTICK_PATTERN = /`([^`]+)`/g;
const BOLD_PATTERN = /\*\*([^*]+)\*\*/g;

function renderLtrTokens(segment: string, keyPrefix: string) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of segment.matchAll(BACKTICK_PATTERN)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      nodes.push(segment.slice(lastIndex, matchIndex));
    }
    nodes.push(
      <bdi key={`${keyPrefix}-ltr-${matchIndex}`} dir="ltr" className="ltr-token">
        {match[1]}
      </bdi>
    );
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < segment.length) {
    nodes.push(segment.slice(lastIndex));
  }

  return nodes;
}

export function RichText({ text }: RichTextProps) {
  const parts: Array<{ type: 'text' | 'bold'; value: string }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(BOLD_PATTERN)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, matchIndex) });
    }
    parts.push({ type: 'bold', value: match[1] });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return (
    <>
      {parts.map((part, index) => {
        const children = renderLtrTokens(part.value, `p-${index}`);
        return part.type === 'bold' ? (
          <strong key={index}>{children}</strong>
        ) : (
          <Fragment key={index}>{children}</Fragment>
        );
      })}
    </>
  );
}