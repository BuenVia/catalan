// The part of a guide on one concept at one level, so only what is being practised is shown. A port
// of BarceLang's guideSection (Guides.kt), working on the tokens `marked.lexer` gives.
//
// The result is the level's heading ("## Level A2: …"), then the section whose heading starts with
// `heading` (a concept's `heading` in practice/). A ### section leaves out any #### part that is
// another concept's own section (one of `others`); a #### part comes after its ### section's heading
// and introduction, without the other parts. Empty if the level or heading isn't found.

// A heading's text without its Markdown emphasis, as the concepts' headings are written.
const plain = (token) => token.text.replace(/[*_`]/g, '');

const isHeading = (token) => token?.type === 'heading';

export default function guideSection(tokens, level, heading, others = []) {
  const startsWith = (token, prefix) => plain(token).startsWith(prefix);
  // Where the section starting at `from` ends: at the next heading of `depth` or above.
  const end = (from, depth) => {
    for (let i = from + 1; i < tokens.length; i++) {
      if (isHeading(tokens[i]) && tokens[i].depth <= depth) return i;
    }
    return tokens.length;
  };

  const levelStart = tokens.findIndex((t) => isHeading(t) && t.depth === 2 && startsWith(t, `Level ${level}`));
  if (levelStart < 0) return [];
  const levelEnd = end(levelStart, 2);
  let start = -1;
  for (let i = levelStart + 1; i < levelEnd; i++) {
    if (isHeading(tokens[i]) && tokens[i].depth >= 3 && startsWith(tokens[i], heading)) {
      start = i;
      break;
    }
  }
  if (start < 0) return [];

  const section = [tokens[levelStart]];
  const depth = tokens[start].depth;
  if (depth >= 4) {
    let parent = -1;
    for (let i = start - 1; i >= levelStart; i--) {
      if (isHeading(tokens[i]) && tokens[i].depth < depth) {
        parent = i;
        break;
      }
    }
    if (parent >= 0 && parent !== levelStart) section.push(...tokens.slice(parent, end(parent, depth)));
    section.push(...tokens.slice(start, end(start, depth)));
  } else {
    const sectionEnd = end(start, depth);
    let i = start;
    while (i < sectionEnd) {
      const part = tokens[i];
      if (i > start && isHeading(part) && others.some((o) => o !== heading && startsWith(part, o))) {
        i = end(i, part.depth);
      } else {
        section.push(tokens[i++]);
      }
    }
  }
  // The rule that closes a level belongs between levels, not under one section.
  while (section.length && ['hr', 'space'].includes(section[section.length - 1].type)) section.pop();
  return section;
}
