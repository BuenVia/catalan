import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router';
import './App.css';
import t from './strings';
import lessons, { sections, sectionOf } from './lessons';
import guides, { LEVELS, practiceKey } from './guides';
import { CONJUGATE } from './utils/answers';
import { loadProgress, saveResult } from './utils/progress';
import { cardsIn, lessonCompletionTimes } from './utils/review';
import { createReviewStore } from './utils/reviewStore';
// Supabase is switched off for now: progress stays in this browser's localStorage. To reconnect,
// uncomment this import and the createSupabaseClient() call in App below.
// import { createSupabaseClient } from './utils/supabase';
import LessonList, { ModuleList } from './components/LessonList';
import LessonScreen from './components/LessonScreen';
import CompletedLessons, { MIXED_ROUND_SIZE } from './components/CompletedLessons';
import PracticeSession from './components/PracticeSession';
import Results from './components/Results';
import GuideList from './components/GuideList';
import GuideScreen from './components/GuideScreen';
import Calendar from './components/Calendar';
import Footer from './components/Footer';

const exercisesById = new Map(lessons.flatMap((lesson) => lesson.exercises).map((e) => [e.id, e]));
const exerciseIdsBySection = new Map(
  sections.map((section) => [section.id, new Set(section.lessons.flatMap((l) => l.exercises.map((e) => e.id)))])
);
const MODES = ['translate', 'listen', 'speak'];

// Where each page lives. The router itself (BrowserRouter, or MemoryRouter in tests) wraps <App>.
//   /                                         one button per module
//   /modules/:sectionId                       a module's page, listing its lessons
//   /modules/:sectionId/completed             a module's completed lessons
//   /modules/:sectionId/completed/:mode       a random selection from those lessons' sentences
//   /modules/:sectionId/review/:mode          the module's due reviews; the exercise ids are fixed
//                                             when the review starts and passed as location state
//   /lessons/:lessonId                        a lesson
//   /lessons/:lessonId/practice/:mode         a round of a lesson's sentences
//   /lessons/:lessonId/practice/conjugate     a verb lesson's six present-tense forms, on their own
//   /guides                                   the Grammar Guide's list of guides
//   /guides/:guideId?level=A2&concept=plurals one grammar guide's section on a concept at a level,
//                                             chosen in its practice panel (the level's first by default)
//   /guides/:guideId/practice/:level/:concept/:mode  all of a guide's sentences on that concept
//   /calendari                                a personal calendar; nothing links to it
// where mode is 'translate', 'listen' or 'speak'. A round's results replace it at the same URL.
export const paths = {
  home: () => '/',
  section: (sectionId) => `/modules/${sectionId}`,
  completed: (sectionId) => `/modules/${sectionId}/completed`,
  mixed: (sectionId, mode) => `/modules/${sectionId}/completed/${mode}`,
  review: (sectionId, mode) => `/modules/${sectionId}/review/${mode}`,
  lesson: (lessonId) => `/lessons/${lessonId}`,
  practice: (lessonId, mode) => `/lessons/${lessonId}/practice/${mode}`,
  guides: () => '/guides',
  guide: (guideId, level, concept) =>
    `/guides/${guideId}${level ? `?${new URLSearchParams(concept ? { level, concept } : { level })}` : ''}`,
  guidePractice: (guideId, level, concept, mode) => `/guides/${guideId}/practice/${level}/${concept}/${mode}`,
};

// The current time, kept fresh enough that cards fall due while a page is open.
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60 * 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function Header() {
  const navigate = useNavigate();
  return (
    <header className="app-header">
      <button type="button" className="app-title" onClick={() => navigate(paths.home())}>{t.appTitle}</button>
      <p className="app-subtitle">{t.appSubtitle}</p>
    </header>
  );
}

function WithHeader() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function HomePage({ progress }) {
  const navigate = useNavigate();
  return (
    <ModuleList
      sections={sections}
      guideCount={guides.length}
      progress={progress}
      onOpen={(sectionId) => navigate(paths.section(sectionId))}
      onOpenGuide={() => navigate(paths.guides())}
    />
  );
}

function GuidesPage() {
  const navigate = useNavigate();
  return (
    <GuideList
      guides={guides}
      onSelect={(guideId) => navigate(paths.guide(guideId))}
      onBack={() => navigate(paths.home())}
    />
  );
}

function GuidePage({ progress }) {
  const navigate = useNavigate();
  const { guideId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const guide = guides.find((g) => g.id === guideId);
  if (!guide) return <Navigate to={paths.guides()} replace />;
  const requested = searchParams.get('level');
  const level = guide.practice?.[requested] ? requested : LEVELS.find((l) => guide.practice?.[l]);
  const sets = guide.practice?.[level] ?? [];
  const set = sets.find((s) => s.slug === searchParams.get('concept')) ?? sets[0];
  return (
    <GuideScreen
      guide={guide}
      level={level}
      set={set}
      onLevel={(l) => setSearchParams({ level: l }, { replace: true })}
      onConcept={(concept) => setSearchParams({ level, concept }, { replace: true })}
      bestFor={(l, concept) => progress[practiceKey(guide.id, l, concept)]}
      onPractise={(l, concept, mode) => navigate(paths.guidePractice(guide.id, l, concept, mode))}
      onBack={() => navigate(paths.guides())}
    />
  );
}

function SectionPage({ progress, completedAt, cards, now, syncStatus }) {
  const navigate = useNavigate();
  const { sectionId } = useParams();
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return <Navigate to={paths.home()} replace />;
  return (
    <LessonList
      section={section}
      progress={progress}
      completedAt={completedAt}
      reviewCards={cardsIn(cards, exerciseIdsBySection.get(section.id))}
      now={now}
      syncStatus={syncStatus}
      onReview={(mode, exerciseIds) => navigate(paths.review(section.id, mode), { state: { exerciseIds } })}
      onOpenCompleted={() => navigate(paths.completed(section.id))}
      onSelect={(lessonId) => navigate(paths.lesson(lessonId))}
      onBack={() => navigate(paths.home())}
    />
  );
}

const completedIn = (section, completedAt) => section.lessons.filter((l) => completedAt.has(l.id));

function CompletedPage({ completedAt }) {
  const navigate = useNavigate();
  const { sectionId } = useParams();
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return <Navigate to={paths.home()} replace />;
  return (
    <CompletedLessons
      section={section}
      lessons={completedIn(section, completedAt)}
      onPractise={(mode) => navigate(paths.mixed(section.id, mode))}
      onBack={() => navigate(paths.section(section.id))}
    />
  );
}

function LessonPage({ progress }) {
  const navigate = useNavigate();
  const { lessonId } = useParams();
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return <Navigate to={paths.home()} replace />;
  return (
    <LessonScreen
      lesson={lesson}
      progress={progress[lesson.id]}
      onPractise={(mode) => navigate(paths.practice(lesson.id, mode))}
      onBack={() => navigate(paths.section(sectionOf(lesson.id).id))}
    />
  );
}

// A round of practice, then its results in its place. Retrying starts a fresh round.
// Without a `store`, answers don't go into the spaced-repetition reviews.
function Round({
  exercises,
  roundSize,
  mode,
  modeLabels,
  scoreLabel,
  title,
  backLabel,
  backTo,
  retry,
  store,
  onRoundComplete,
  onResult,
}) {
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const back = () => navigate(backTo);

  if (result) {
    return (
      <>
        <Header />
        <Results
          title={title}
          mode={mode}
          modeLabels={modeLabels}
          scoreLabel={scoreLabel}
          correct={result.correct}
          total={result.total}
          onRetry={
            retry
              ? () => {
                  setResult(null);
                  setAttempt((a) => a + 1);
                  window.scrollTo(0, 0);
                }
              : null
          }
          backLabel={backLabel}
          onBack={back}
        />
      </>
    );
  }
  return (
    <PracticeSession
      key={attempt}
      exercises={exercises}
      roundSize={roundSize}
      mode={mode}
      onAnswer={(exercise, passed) => store?.recordAnswer(exercise.id, mode, passed)}
      onRoundComplete={onRoundComplete}
      onFinish={(r) => {
        onResult?.(r);
        setResult(r);
        window.scrollTo(0, 0);
      }}
      onExit={back}
    />
  );
}

function LessonRound({ store, setProgress }) {
  const { lessonId, mode } = useParams();
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return <Navigate to={paths.home()} replace />;
  // Conjugating keeps a best score, but its forms aren't reviewed and don't complete the lesson.
  if (mode === CONJUGATE && lesson.drill) {
    return (
      <Round
        exercises={lesson.drill}
        mode={mode}
        modeLabels={t.conjugateModeLabels}
        scoreLabel={t.formsCorrect}
        title={lesson.title}
        backLabel={t.backToLesson}
        backTo={paths.lesson(lesson.id)}
        retry
        onResult={({ correct, total }) => setProgress(saveResult(lesson.id, mode, correct, total))}
      />
    );
  }
  if (!MODES.includes(mode)) return <Navigate to={paths.lesson(lesson.id)} replace />;
  return (
    <Round
      exercises={lesson.exercises}
      mode={mode}
      title={lesson.title}
      backLabel={t.backToLesson}
      backTo={paths.lesson(lesson.id)}
      retry
      store={store}
      onRoundComplete={() => store.recordRoundFinished(lesson.id, mode)}
      onResult={({ correct, total }) => setProgress(saveResult(lesson.id, mode, correct, total))}
    />
  );
}

function ReviewRound({ store }) {
  const { sectionId, mode } = useParams();
  const exerciseIds = useLocation().state?.exerciseIds;
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return <Navigate to={paths.home()} replace />;
  const exercises = (exerciseIds ?? []).map((id) => exercisesById.get(id)).filter(Boolean);
  // A review opened without its sentences (say, from a bookmark) goes back to the module's page,
  // which shows what's due now.
  if (!MODES.includes(mode) || exercises.length === 0) return <Navigate to={paths.section(section.id)} replace />;
  return (
    <Round
      exercises={exercises}
      mode={mode}
      title={t.review}
      backLabel={t.finish}
      backTo={paths.section(section.id)}
      retry={false}
      store={store}
    />
  );
}

function MixedRound({ store, completedAt }) {
  const { sectionId, mode } = useParams();
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return <Navigate to={paths.home()} replace />;
  const exercises = completedIn(section, completedAt).flatMap((l) => l.exercises);
  if (!MODES.includes(mode) || exercises.length === 0) return <Navigate to={paths.completed(section.id)} replace />;
  return (
    <Round
      exercises={exercises}
      roundSize={MIXED_ROUND_SIZE}
      mode={mode}
      title={t.completedLessons}
      backLabel={t.backToSentences}
      backTo={paths.completed(section.id)}
      retry
      store={store}
    />
  );
}

// A guide's practice is kept apart from the lessons: its best score per level, concept and mode is
// saved, but its sentences don't come back for review. A round asks all of the concept's sentences.
function GuideRound({ setProgress }) {
  const { guideId, level, concept, mode } = useParams();
  const guide = guides.find((g) => g.id === guideId);
  if (!guide) return <Navigate to={paths.guides()} replace />;
  const set = guide.practice?.[level]?.find((s) => s.slug === concept);
  if (!set || !MODES.includes(mode)) return <Navigate to={paths.guide(guide.id)} replace />;
  return (
    <Round
      exercises={set.exercises}
      mode={mode}
      modeLabels={t.guideModes}
      title={`${guide.title} ${level}: ${set.concept}`}
      backLabel={t.backToGuide}
      backTo={paths.guide(guide.id, level, concept)}
      retry
      onResult={({ correct, total }) =>
        setProgress(saveResult(practiceKey(guide.id, level, concept), mode, correct, total))
      }
    />
  );
}

// `client` is for tests; by default it comes from the Supabase settings in .env.local.
function App({ client }) {
  const [progress, setProgress] = useState(loadProgress);
  const [store] = useState(() =>
    // createReviewStore({ client: client === undefined ? createSupabaseClient() : client })
    createReviewStore({ client: client === undefined ? null : client })
  );
  const { cards, rounds, status } = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const now = useNow();
  const completedAt = useMemo(() => lessonCompletionTimes(rounds), [rounds]);
  const location = useLocation();

  // Each return to the app picks up anything changed in Supabase and retries waiting uploads.
  useEffect(() => {
    store.sync();
    const onVisible = () => {
      if (document.visibilityState === 'visible') store.sync();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [store]);

  // Each new page starts at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app">
      <Routes>
        <Route element={<WithHeader />}>
          <Route index element={<HomePage progress={progress} />} />
          <Route path="guides" element={<GuidesPage />} />
          <Route path="guides/:guideId" element={<GuidePage progress={progress} />} />
          <Route
            path="modules/:sectionId"
            element={
              <SectionPage progress={progress} completedAt={completedAt} cards={cards} now={now} syncStatus={status} />
            }
          />
          <Route path="modules/:sectionId/completed" element={<CompletedPage completedAt={completedAt} />} />
          <Route path="lessons/:lessonId" element={<LessonPage progress={progress} />} />
          <Route path="*" element={<Navigate to={paths.home()} replace />} />
        </Route>
        {/* Practice pages have no header; a round's results add it back. Each visit is a new round. */}
        <Route
          path="lessons/:lessonId/practice/:mode"
          element={<LessonRound key={location.key} store={store} setProgress={setProgress} />}
        />
        <Route
          path="guides/:guideId/practice/:level/:concept/:mode"
          element={<GuideRound key={location.key} setProgress={setProgress} />}
        />
        <Route path="modules/:sectionId/review/:mode" element={<ReviewRound key={location.key} store={store} />} />
        <Route
          path="modules/:sectionId/completed/:mode"
          element={<MixedRound key={location.key} store={store} completedAt={completedAt} />}
        />
        <Route path="calendari" element={<Calendar />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
