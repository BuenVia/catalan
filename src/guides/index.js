// The Grammar Guide: reference notes on Catalan grammar, A1 to B1, one Markdown file per topic.
// The files are kept as plain .md so they can be edited (or regenerated) directly. Importing one
// gives the URL the build copies it to, with a content hash in its name, so a guide is only
// downloaded when it's opened and browsers can cache it until it changes. To add a guide, drop the
// .md file in this folder and add it to the list below.
//
// A guide can also have practice sentences, in practice/, one list per level (see
// practice/pronouns.js). Each becomes an exercise like a lesson's, prompted in Spanish, with the
// guide section it practises as its `concept`.

import { prepareExercise } from '../utils/answers';
import nouns from './1_catalan_nouns_and_articles_guide_a1_b1.md';
import pronouns from './2_catalan_pronouns_guide_a1_b1.md';
import adjectives from './3_catalan_adjectives_guide_a1_b1.md';
import adverbs from './4_catalan_adverbs_guide_a1_b1.md';
import verbs from './5_catalan_verbs_guide_a1_b1.md';
import nounsPractice from './practice/nouns';
import pronounsPractice from './practice/pronouns';
import adjectivesPractice from './practice/adjectives';
import adverbsPractice from './practice/adverbs';
import verbsPractice from './practice/verbs';

export const LEVELS = ['A1', 'A2', 'B1'];

// { A1: [exercise], ... }, numbering each level's sentences in order for their ids.
function preparePractice(guideId, practice) {
  return Object.fromEntries(
    LEVELS.filter((level) => practice[level]).map((level) => [
      level,
      practice[level]
        .flatMap(({ concept, sentences }) =>
          sentences.map(([spanish, pattern, alsoAccepted]) => ({ concept, spanish, pattern, alsoAccepted }))
        )
        .map((exercise, i) => prepareExercise({ id: `guide-${guideId}-${level}-${i + 1}`, ...exercise })),
    ])
  );
}

// list of guides
const guides = [
  { id: 'nouns', icon: '📦', title: 'Nouns and articles', url: nouns, practice: nounsPractice },
  { id: 'pronouns', icon: '👉', title: 'Pronouns', url: pronouns, practice: pronounsPractice },
  { id: 'adjectives', icon: '🎨', title: 'Adjectives', url: adjectives, practice: adjectivesPractice },
  { id: 'adverbs', icon: '⏱️', title: 'Adverbs', url: adverbs, practice: adverbsPractice },
  { id: 'verbs', icon: '🏃', title: 'Verbs', url: verbs, practice: verbsPractice },
].map((guide) => (guide.practice ? { ...guide, practice: preparePractice(guide.id, guide.practice) } : guide));

// Where a guide's practice results are kept in the saved progress.
export const practiceKey = (guideId, level) => `guide-${guideId}-${level}`;

export default guides;
