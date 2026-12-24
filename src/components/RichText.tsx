import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

const BACKTICK_PATTERN = /`([^`]+)`/g;

export function RichText({ text }: RichTextProps) {
  const parts: Array<{ type: 'text' | 'ltr'; value: string }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(BACKTICK_PATTERN)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, matchIndex) });
    }
    parts.push({ type: 'ltr', value: match[1] });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return (
    <>
      {parts.map((part, index) =>
        part.type === 'ltr' ? (
          <bdi key={index} dir="ltr" className="ltr-token">
            {part.value}
          </bdi>
        ) : (
          <Fragment key={index}>{part.value}</Fragment>
        )
      )}
    </>
  );
}
