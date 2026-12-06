// The Grammar Guide: reference notes on Catalan grammar, A1 to B1, one Markdown file per topic.
// The files are kept as plain .md so they can be edited (or regenerated) directly. Importing one
// gives the URL the build copies it to, with a content hash in its name, so a guide is only
// downloaded when it's opened and browsers can cache it until it changes. To add a guide, drop the
// .md file in this folder and add it to the list below.

import nouns from './1_catalan_nouns_and_articles_guide_a1_b1.md';
import pronouns from './2_catalan_pronouns_guide_a1_b1.md';
import adjectives from './3_catalan_adjectives_guide_a1_b1.md';
import adverbs from './4_catalan_adverbs_guide_a1_b1.md';
import verbs from './5_catalan_verbs_guide_a1_b1.md';

// list of guides
const guides = [
  { id: 'nouns', icon: '📦', title: 'Nouns and articles', url: nouns },
  { id: 'pronouns', icon: '👉', title: 'Pronouns', url: pronouns },
  { id: 'adjectives', icon: '🎨', title: 'Adjectives', url: adjectives },
  { id: 'adverbs', icon: '⏱️', title: 'Adverbs', url: adverbs },
  { id: 'verbs', icon: '🏃', title: 'Verbs', url: verbs },
];

export default guides;
