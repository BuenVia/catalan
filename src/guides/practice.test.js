import guides, { LEVELS } from '.';
import { CORRECT, checkAnswer } from '../utils/answers';
import { GUIDE_ROUND_SIZE } from '../components/GuideScreen';

const withPractice = guides.filter((guide) => guide.practice);

it('has practice sentences for every level of every guide', () => {
  for (const guide of guides) {
    for (const level of LEVELS) expect(guide.practice[level].length).toBeGreaterThanOrEqual(GUIDE_ROUND_SIZE);
  }
});

describe.each(withPractice.map((g) => [g.id, g]))('%s practice', (_, guide) => {
  const exercises = Object.values(guide.practice).flat();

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
    for (const level of Object.keys(guide.practice)) {
      const prompts = guide.practice[level].map((e) => e.spanish);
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
