import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import guides, { LEVELS, conceptSlug } from '.';
import guideSection from './section';
import { CORRECT, checkAnswer } from '../utils/answers';

const withPractice = guides.filter((guide) => guide.practice);

// In tests a guide's URL is its file name.
const tokensOf = (guide) => marked.lexer(fs.readFileSync(path.join(__dirname, path.basename(guide.url)), 'utf8'));
// A section's headings, as they read.
const headingsOf = (tokens) => tokens.filter((t) => t.type === 'heading').map((t) => t.text.replace(/[*_`]/g, ''));
const sectionOf = (guide, level, concept) => {
  const sets = guide.practice[level];
  const set = sets.find((s) => s.concept === concept);
  return headingsOf(guideSection(tokensOf(guide), level, set.heading, sets.map((s) => s.heading)));
};

it('has practice sentences on several concepts for every level of every guide', () => {
  for (const guide of guides) {
    for (const level of LEVELS) {
      expect(guide.practice[level].length).toBeGreaterThan(1);
      for (const set of guide.practice[level]) expect(set.exercises.length).toBeGreaterThan(0);
    }
  }
});

it('makes URL-safe names for concepts', () => {
  expect(conceptSlug('Reflexive pronouns')).toBe('reflexive-pronouns');
  expect(conceptSlug('Només, tan sols and solament')).toBe('nomes-tan-sols-and-solament');
  expect(conceptSlug('Yes, no, also, neither, maybe')).toBe('yes-no-also-neither-maybe');
});

it('shows only the section on a concept, under its level’s heading', () => {
  const pronouns = guides.find((g) => g.id === 'pronouns');
  expect(sectionOf(pronouns, 'A2', 'Reflexive pronouns')).toEqual([
    'Level A2: Reflexive, Direct, Indirect & Interrogative Pronouns',
    '2. Reflexive Pronouns (Els pronoms reflexius)',
  ]);
  // A section keeps its own subsections, and leaves no rule at the end.
  const combining = guideSection(tokensOf(pronouns), 'B1', '4. Combining Weak Pronouns');
  expect(headingsOf(combining)).toEqual([
    'Level B1: Adverbial Pronouns (en & hi), Neutral ho & Combinations',
    '4. Combining Weak Pronouns (Combinació de pronoms febles)',
    expect.stringMatching(/^Crucial B1 Rule: Li \+ el/),
    'Common CI + CD Combinations (1st & 2nd Person)',
  ]);
  expect(combining.at(-1).type).not.toBe('hr');
});

it('shows a concept that is part of a section with its section’s introduction, but not the other parts', () => {
  const adverbs = guides.find((g) => g.id === 'adverbs');
  expect(sectionOf(adverbs, 'B1', 'Encara and ja')).toEqual([
    'Level B1: Nuances, Adverbial Pronouns & Idiomatic Expressions',
    '1. Tricky B1 Adverb Distinctions',
    'A. Encara vs. Ja (Still/Yet vs. Already/Anymore)',
  ]);
  // A section leaves out its parts that are other concepts, but keeps the rest.
  const adjectives = guides.find((g) => g.id === 'adjectives');
  expect(sectionOf(adjectives, 'B1', 'Superlatives')).toEqual([
    'Level B1: Position Nuances, Superlatives & Nominalization',
    '3. Superlatives (El superlatiu)',
    'A. Relative Superlative ("the most ... of/in")',
    'B. Absolute Superlative ("very / extremely ...")',
  ]);
  expect(sectionOf(adjectives, 'A1', 'Two-ending adjectives')).toEqual([
    'Level A1: Gender, Number & Basic Placement',
    '1. Gender Agreement (El gènere)',
    'A. Two-Ending Adjectives (Adjectius de dues terminacions)',
  ]);
});

it('returns nothing for a level or heading the guide doesn’t have', () => {
  const tokens = tokensOf(guides[0]);
  expect(guideSection(tokens, 'C2', '1. Gender of Nouns')).toEqual([]);
  expect(guideSection(tokens, 'A1', 'No such section')).toEqual([]);
});

describe.each(withPractice.map((g) => [g.id, g]))('%s practice', (_, guide) => {
  const exercises = Object.values(guide.practice).flatMap((sets) => sets.flatMap((s) => s.exercises));

  it('finds every concept’s section in the guide, with its own text, and names concepts uniquely', () => {
    const tokens = tokensOf(guide);
    for (const [level, sets] of Object.entries(guide.practice)) {
      expect(new Set(sets.map((s) => s.slug)).size).toBe(sets.length);
      for (const set of sets) {
        const section = guideSection(tokens, level, set.heading, sets.map((s) => s.heading));
        expect(section.filter((t) => t.type !== 'heading' && t.type !== 'space').length).toBeGreaterThan(0);
      }
    }
  });

  it('gives every sentence a unique id, a concept, a Spanish prompt and a model answer', () => {
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    for (const e of exercises) {
      expect(e.concept).toBeTruthy();
      expect(e.spanish).toBeTruthy();
      expect(e.answer).toBeTruthy();
      expect(e.answer).not.toMatch(/[{}|’]/);
    }
  });

  it('never asks the same Spanish twice at a level', () => {
    for (const sets of Object.values(guide.practice)) {
      const prompts = sets.flatMap((s) => s.exercises.map((e) => e.spanish));
      expect(new Set(prompts).size).toBe(prompts.length);
    }
  });

  it('accepts every wording of every sentence when written or transcribed', () => {
    for (const e of exercises) {
      for (const wording of e.wordings) {
        expect(checkAnswer(e, wording, 'translate')).toBe(CORRECT);
      }
      expect(checkAnswer(e, e.answer, 'listen')).toBe(CORRECT);
    }
  });
});
