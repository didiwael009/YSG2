// "Question? Answer", "Topic: angle", "Claim. Result": the title breaks where its sentence does.
const TWO_PARTS = /^(.{8,}?[?!.:\u2014])\s+(\S.{7,})$/;
// No full stop inside the title: break at its first comma.
const AT_COMMA = /^(.{8,}?,)\s+(\S.{7,})$/;

export const splitTitle = (title: string): [string, string?] => {
  const match = title.match(TWO_PARTS) ?? title.match(AT_COMMA);
  return match ? [match[1], match[2]] : [title];
};

// index.css gives every span a body size: the title sets its own.
const LINE = "block text-balance text-[1em] leading-[1.06]";

/** Article title: the second part starts on its own line, in the accent colour. */
const PostTitle = ({ title, accentClass }: { title: string; accentClass: string }) => {
  const [first, second] = splitTitle(title);
  if (!second) return <span className={LINE}>{first}</span>;
  return (
    <>
      <span className={LINE}>{first}</span>{" "}
      <span className={`mt-[0.22em] block text-balance text-[0.78em] leading-[1.1] ${accentClass}`}>{second}</span>
    </>
  );
};

export default PostTitle;
