import '@testing-library/jest-dom';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';
import lessons from './lessons';
import guides from './guides';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {}; // not implemented in jsdom
});

// An in-memory stand-in for Supabase, so these tests never reach the real database. Without one,
// the app keeps progress in the browser only.
function fakeClient({ cards = [], rounds = [] } = {}) {
  const client = {
    uploadedCards: [],
    uploadedRounds: [],
    fetchCards: async () => cards,
    fetchRounds: async () => rounds,
    upsertCards: async (list) => client.uploadedCards.push(...list),
    insertRounds: async (list) => client.uploadedRounds.push(...list),
  };
  return client;
}

// For tests of a guide's practice buttons: the guide itself starts downloading but never arrives.
const realFetch = global.fetch;
afterEach(() => {
  global.fetch = realFetch;
});
function stubGuideDownloads() {
  global.fetch = jest.fn(() => new Promise(() => {}));
}

// Waits for the first sync, so its updates don't land after the test has moved on.
async function renderApp(client = null, path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App client={client} />
    </MemoryRouter>
  );
  await act(async () => {});
}

// Answers every sentence of a translating round correctly, then opens the results, waiting for
// each answer's upload.
async function answerTranslateRound(count) {
  const byEnglish = Object.fromEntries(lessons.flatMap((l) => l.exercises).map((e) => [e.english, e.answer]));
  for (let i = 0; i < count; i++) {
    const english = screen.getByText((_, el) => el.classList.contains('prompt')).textContent;
    fireEvent.change(screen.getByPlaceholderText('Your answer in Catalan'), { target: { value: byEnglish[english] } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await act(async () => {});
    expect(screen.getByText('✓ Correct')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: i === count - 1 ? 'See results' : 'Next sentence' }));
  }
}

it('shows a lesson explanation, practice buttons and sentence list, and runs a round', async () => {
  await renderApp();
  fireEvent.click(screen.getByRole('button', { name: /Grammar(?! Guide)/ }));
  fireEvent.click(screen.getByText('Greetings and introductions'));

  expect(screen.getByRole('heading', { name: 'Introducing yourself' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Read English, write Catalan' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Hear Catalan, transcribe it' })).toBeInTheDocument();
  // jsdom has no speech recognition, so speaking is replaced by a note.
  expect(screen.queryByRole('button', { name: 'Read English, say it in Catalan' })).not.toBeInTheDocument();
  expect(screen.getByText('Sóc de Londres.')).toBeInTheDocument();
  expect(screen.getByText("I'm from London.")).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Read English, write Catalan' }));
  const byEnglish = Object.fromEntries(lessons[0].exercises.map((e) => [e.english, e.answer]));
  for (let i = 0; i < 15; i++) {
    const english = screen.getByText((_, el) => el.classList.contains('prompt')).textContent;
    fireEvent.change(screen.getByPlaceholderText('Your answer in Catalan'), {
      target: { value: i === 0 ? 'wrong' : byEnglish[english] },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText(i === 0 ? '✗ Incorrect' : '✓ Correct')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: i === 14 ? 'See results' : 'Next sentence' }));
  }

  expect(screen.getByText('14 / 15')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Back to lesson' }));
  expect(screen.getByRole('button', { name: /Read English, write Catalan · ✓ 14\/15/ })).toBeInTheDocument();
});

it('practises a verb’s six present-tense forms on their own, without reviewing them', async () => {
  const client = fakeClient();
  await renderApp(client, '/lessons/ca-verb-lesson-01');
  fireEvent.click(screen.getByRole('button', { name: 'Conjugate the verb on its own' }));

  const ser = lessons.find((l) => l.id === 'ca-verb-lesson-01');
  const byPrompt = Object.fromEntries(ser.drill.map((e) => [e.prompt, e.answer.split(' ')[1]]));
  for (let i = 0; i < 6; i++) {
    expect(screen.getByText(`Form ${i + 1} of 6`)).toBeInTheDocument();
    const prompt = screen.getByText((_, el) => el.classList.contains('prompt')).textContent;
    fireEvent.change(screen.getByPlaceholderText('Your answer in Catalan'), {
      target: { value: i === 0 ? 'wrong' : byPrompt[prompt] },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText(i === 0 ? '✗ Incorrect' : '✓ Correct')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: i === 5 ? 'See results' : 'Next form' }));
  }
  await act(async () => {});

  expect(screen.getByText('5 / 6')).toBeInTheDocument();
  expect(screen.getByText('forms correct')).toBeInTheDocument();
  expect(client.uploadedCards).toEqual([]);
  expect(client.uploadedRounds).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Back to lesson' }));
  expect(screen.getByRole('button', { name: /Conjugate the verb on its own · ✓ 5\/6/ })).toBeInTheDocument();
});

it('offers conjugation only in verb lessons', async () => {
  await renderApp(null, '/lessons/ca-a1-lesson-01');
  expect(screen.queryByRole('button', { name: /Conjugate/ })).not.toBeInTheDocument();
});

it('asks the sentences in a shuffled order, each exactly once', async () => {
  // With Math.random() always 0, the shuffle gives a fixed order that differs from the lesson's.
  const random = jest.spyOn(Math, 'random').mockReturnValue(0);
  await renderApp();
  fireEvent.click(screen.getByRole('button', { name: /Grammar(?! Guide)/ }));
  fireEvent.click(screen.getByText('Greetings and introductions'));
  fireEvent.click(screen.getByRole('button', { name: 'Read English, write Catalan' }));

  const asked = [];
  for (let i = 0; i < 15; i++) {
    asked.push(screen.getByText((_, el) => el.classList.contains('prompt')).textContent);
    fireEvent.change(screen.getByPlaceholderText('Your answer in Catalan'), { target: { value: 'x' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    fireEvent.click(screen.getByRole('button', { name: i === 14 ? 'See results' : 'Next sentence' }));
  }
  random.mockRestore();

  const inLessonOrder = lessons[0].exercises.map((e) => e.english);
  expect(asked).not.toEqual(inLessonOrder);
  expect([...asked].sort()).toEqual([...inLessonOrder].sort());
});

it('shows one button per module on the home screen, and no lessons', async () => {
  await renderApp();
  expect(screen.getAllByRole('button', { name: /^\d+ lessons/ })).toHaveLength(3);
  expect(screen.getByRole('button', { name: /^16 lessons Grammar/ })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^9 lessons CPNL/ })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^20 lessons Verbs/ })).toBeInTheDocument();
  expect(screen.queryByText('Greetings and introductions')).not.toBeInTheDocument();
  expect(screen.queryByText('Qui soc? Who am I?')).not.toBeInTheDocument();
  expect(screen.queryByText('Ser: to be')).not.toBeInTheDocument();
});

it('opens a lesson from the CPNL module', async () => {
  await renderApp();
  fireEvent.click(screen.getByRole('button', { name: /CPNL/ }));
  expect(screen.getByRole('heading', { name: 'CPNL' })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /^Lesson \d+/ })).toHaveLength(9);

  fireEvent.click(screen.getByText('Qui soc? Who am I?'));
  expect(screen.getByRole('heading', { name: 'Task: greet and introduce yourself' })).toBeInTheDocument();
  expect(screen.getByText('Soc de Manchester.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Read English, write Catalan' })).toBeInTheDocument();
});

it('opens the Verbs module, returns there from a verb lesson, then goes home', async () => {
  await renderApp();
  fireEvent.click(screen.getByRole('button', { name: /Verbs/ }));
  expect(screen.getByRole('heading', { name: 'Verbs' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Grammar' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /^Lesson \d+/ })).toHaveLength(20);

  fireEvent.click(screen.getByText('Ser: to be'));
  expect(screen.getByRole('heading', { name: 'Present tense' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: '← Back' }));
  expect(screen.getByRole('heading', { name: 'Verbs' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '← Back' }));
  expect(screen.getAllByRole('button', { name: /^\d+ lessons/ })).toHaveLength(3);
});

it('shows the reviews due in a module, and reviewing them updates their cards', async () => {
  const card = (exerciseId, mode, dueAt) => ({ exerciseId, mode, repetitions: 1, intervalDays: 1, ease: 2.5, dueAt });
  const client = fakeClient({
    cards: [
      card('ca-a1-001', 'translate', 0),
      card('ca-a1-002', 'translate', 0),
      card('ca-a1-003', 'translate', 0),
      card('ca-a1-004', 'listen', 0),
      card('ca-a1-005', 'translate', Date.now() + 86400000), // not due yet
      card('ca-a1-006', 'speak', 0), // speaking isn't reviewed
      card('es-b2-001', 'translate', 0), // BarceLang's Spanish, not in this app
      card('ca-verb-001', 'listen', 0),
    ],
  });
  await renderApp(client);
  fireEvent.click(screen.getByRole('button', { name: /Grammar(?! Guide)/ }));

  expect(await screen.findByText('4 reviews due')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Hear Catalan, transcribe it (1)' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Read English, write Catalan (3)' }));
  await answerTranslateRound(3);

  await act(async () => {}); // let the uploads finish
  expect(screen.getByText('3 / 3')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Practise again' })).not.toBeInTheDocument();
  expect(client.uploadedCards.map((c) => c.exerciseId).sort()).toEqual(['ca-a1-001', 'ca-a1-002', 'ca-a1-003']);
  expect(client.uploadedCards.every((c) => c.repetitions === 2 && c.intervalDays === 3)).toBe(true);

  fireEvent.click(screen.getByRole('button', { name: 'Finish' }));
  expect(screen.getByText('1 review due')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Read English, write Catalan \(/ })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '← Back' }));
  fireEvent.click(screen.getByRole('button', { name: /Verbs/ }));
  expect(screen.getByRole('button', { name: 'Hear Catalan, transcribe it (1)' })).toBeInTheDocument();
});

it('lists completed lessons from the database and practises 15 of their sentences', async () => {
  const client = fakeClient({
    rounds: [
      { lessonId: 'ca-a1-lesson-01', mode: 'translate', completedAt: Date.UTC(2026, 10, 6, 12) },
      { lessonId: 'ca-a1-lesson-01', mode: 'listen', completedAt: Date.UTC(2026, 10, 7, 12) },
      { lessonId: 'ca-a1-lesson-02', mode: 'translate', completedAt: Date.UTC(2026, 10, 8, 12) },
    ],
  });
  await renderApp(client);
  fireEvent.click(screen.getByRole('button', { name: /Grammar(?! Guide)/ }));

  expect(await screen.findByText('Mixed practice from 1 lesson')).toBeInTheDocument();
  expect(screen.getAllByText(/^Completed (?!lessons)/)).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: /Completed lessons/ }));
  expect(screen.getByRole('heading', { name: /Greetings and introductions/ })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Ser and estar/i })).not.toBeInTheDocument();
  expect(screen.getByText('Sóc de Londres.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Read English, write Catalan' }));
  expect(screen.getByText('Sentence 1 of 15')).toBeInTheDocument();
  await answerTranslateRound(15);
  expect(screen.getByText('15 / 15')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Back to the sentences' }));
  expect(screen.getByRole('heading', { name: 'Completed lessons' })).toBeInTheDocument();
});

it('saves a lesson’s first finished round in each mode to the database', async () => {
  const client = fakeClient();
  await renderApp(client);
  fireEvent.click(screen.getByRole('button', { name: /CPNL/ }));
  expect(await screen.findByText('None yet')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Qui soc? Who am I?'));
  fireEvent.click(screen.getByRole('button', { name: 'Read English, write Catalan' }));
  await answerTranslateRound(15);
  await act(async () => {});

  expect(client.uploadedRounds).toEqual([expect.objectContaining({ lessonId: 'ca-ara-lesson-01', mode: 'translate' })]);
  expect(client.uploadedCards).toHaveLength(15);
});

it('opens a grammar guide and renders its Markdown, offering a retry if it can’t load', async () => {
  const realFetch = global.fetch;
  const fs = require('fs');
  const path = require('path');
  // In tests a guide's URL is its file name, so the fake fetch reads it from src/guides/.
  global.fetch = jest.fn(async (url) => ({
    ok: true,
    text: async () => fs.readFileSync(path.join(__dirname, 'guides', path.basename(url)), 'utf8'),
  }));
  global.fetch.mockRejectedValueOnce(new Error('offline'));
  try {
    await renderApp();
    fireEvent.click(screen.getByRole('button', { name: /Grammar Guide/ }));
    expect(screen.getByRole('heading', { name: 'Grammar Guide' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);

    fireEvent.click(screen.getByRole('button', { name: /Nouns and articles/ }));
    expect(await screen.findByText(/Couldn’t load this guide/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    // Only the section on the concept chosen to practise is shown: the level's first by default.
    expect(await screen.findByRole('heading', { level: 2, name: 'Level A1: The Basics' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /^1\. Gender of Nouns/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: /2\. Number/ })).not.toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Gender of nouns/ })).toBeChecked();

    fireEvent.click(screen.getByRole('radio', { name: /Plurals/ }));
    expect(screen.getByRole('heading', { level: 3, name: /2\. Number: Forming Plurals/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: /^1\. Gender of Nouns/ })).not.toBeInTheDocument();

    // Changing level shows its first concept.
    fireEvent.click(screen.getByRole('button', { name: 'A2' }));
    expect(screen.getByRole('radio', { name: /Contractions/ })).toBeChecked();
    expect(screen.getByRole('heading', { level: 2, name: /^Level A2/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /1\. Preposition \+ Article Contractions/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: /^Level A1/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole('table').length).toBeGreaterThan(0);
    expect(document.querySelector('.guide').textContent).not.toContain('\\rightarrow');

    fireEvent.click(screen.getByRole('button', { name: '← Back' }));
    expect(screen.getByRole('heading', { name: 'Grammar Guide' })).toBeInTheDocument();
  } finally {
    global.fetch = realFetch;
  }
});

it('practises all of a guide’s sentences on the chosen concept and level, from Spanish, and saves the best score', async () => {
  stubGuideDownloads();
  await renderApp(null, '/guides/pronouns');
  expect(screen.getByRole('button', { name: 'A1', pressed: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'B1' }));
  expect(screen.getByRole('button', { name: 'B1', pressed: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('radio', { name: /The pronoun en/ }));
  const set = guides.find((g) => g.id === 'pronouns').practice.B1.find((s) => s.concept === 'The pronoun en');
  const count = set.exercises.length;
  expect(screen.getByText(`The pronoun en: all ${count} sentences`)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Read Spanish, write Catalan' }));
  expect(screen.getByText(new RegExp(`^Sentence 1 of ${count} · `))).toBeInTheDocument();
  const bySpanish = Object.fromEntries(set.exercises.map((e) => [e.spanish, e.answer]));
  for (let i = 0; i < count; i++) {
    const prompt = screen.getByText((_, el) => el.classList.contains('prompt'));
    expect(prompt).toHaveAttribute('lang', 'es');
    fireEvent.change(screen.getByPlaceholderText('Your answer in Catalan'), {
      target: { value: i === 0 ? 'wrong' : bySpanish[prompt.textContent] },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText(i === 0 ? '✗ Incorrect' : '✓ Correct')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: i === count - 1 ? 'See results' : 'Next sentence' }));
  }

  expect(screen.getByText(`${count - 1} / ${count}`)).toBeInTheDocument();
  expect(screen.getByText('Pronouns B1: The pronoun en · Read Spanish, write Catalan')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Back to the guide' }));
  expect(screen.getByRole('button', { name: 'B1', pressed: true })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /The pronoun en/ })).toBeChecked();
  const best = new RegExp(`Read Spanish, write Catalan · ✓ ${count - 1}/${count}`);
  expect(screen.getByRole('button', { name: best })).toBeInTheDocument();
  // The best score is the concept's own.
  fireEvent.click(screen.getByRole('radio', { name: /The pronoun hi/ }));
  expect(screen.getByRole('button', { name: 'Read Spanish, write Catalan' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'A1' }));
  expect(screen.getByRole('button', { name: 'Read Spanish, write Catalan' })).toBeInTheDocument();
});

it('sends a guide round at an unknown level or concept back to the guide', async () => {
  stubGuideDownloads();
  await renderApp(null, '/guides/pronouns/practice/C2/subject-pronouns/translate');
  expect(screen.getByRole('button', { name: 'A1', pressed: true })).toBeInTheDocument();
  cleanup();
  await renderApp(null, '/guides/pronouns/practice/A1/no-such-concept/translate');
  expect(screen.getByRole('radio', { name: /Subject pronouns/ })).toBeChecked();
});

it('opens pages straight from their URLs', async () => {
  await renderApp(null, '/lessons/ca-ara-lesson-01');
  expect(screen.getByRole('heading', { name: 'Task: greet and introduce yourself' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: '← Back' }));
  expect(screen.getByRole('heading', { name: 'CPNL' })).toBeInTheDocument();
});

it('starts a lesson round from its URL', async () => {
  await renderApp(null, '/lessons/ca-a1-lesson-01/practice/translate');
  expect(screen.getByText('Sentence 1 of 15')).toBeInTheDocument();
});

it('sends unknown URLs to the nearest page that exists', async () => {
  await renderApp(null, '/no/such/page');
  expect(screen.getAllByRole('button', { name: /^\d+ lessons/ })).toHaveLength(3);
});

it('sends a round with an unknown mode back to its lesson', async () => {
  await renderApp(null, '/lessons/ca-a1-lesson-01/practice/sing');
  expect(screen.getByRole('heading', { name: 'Introducing yourself' })).toBeInTheDocument();
});

it('sends a review opened without its sentences back to the module', async () => {
  await renderApp(null, '/modules/verbs/review/translate');
  expect(screen.getByRole('heading', { name: 'Verbs' })).toBeInTheDocument();
});

it('shows the personal calendar at /calendari', async () => {
  await renderApp(null, '/calendari');
  expect(screen.getByRole('heading', { name: 'Calendari Personal en Català' })).toBeInTheDocument();
  expect(screen.getByText("Cap d'Any")).toBeInTheDocument();
});

it('links every page to MJClifford.com in a new tab', async () => {
  await renderApp();
  const link = screen.getByRole('link', { name: 'MJClifford.com' });
  expect(link).toHaveAttribute('href', 'https://mjclifford.com');
  expect(link).toHaveAttribute('target', '_blank');
});
