import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getExerciseById } from '../data/exercises.js';
import { EXERCISE_MEDIA_CREDIT } from '../data/exerciseMedia.js';
import { getProfile } from '../lib/appState.js';
import ExerciseAnimation from './ExerciseAnimation.jsx';

export default function FormGuide() {
  const { exerciseId } = useParams();
  const navigate = useNavigate();
  const exercise = getExerciseById(exerciseId);

  if (!exercise) {
    return (
      <div className="page">
        <h1>Move not found</h1>
        <Link to="/train">Back to Train</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <button
        className="btn btn-ghost"
        type="button"
        onClick={() => {
          const idx = window.history.state && window.history.state.idx;
          if (typeof idx === 'number' && idx > 0) {
            navigate(-1);
          } else {
            navigate('/train');
          }
        }}
      >
        Back
      </button>
      <h1>{exercise.name}</h1>
      <p className="muted">Watch the looping animation, then check the cues before you start.</p>

      <article className="card">
        <ExerciseAnimation exerciseId={exercise.id} label={`${exercise.name} animation`} profile={getProfile()} />
      </article>

      <article className="card">
        <h2>Form cues</h2>
        <ol className="cue-list">
          {exercise.cues.map((cue) => <li key={cue}>{cue}</li>)}
        </ol>
      </article>

      <article className="card">
        <h2>Common mistakes</h2>
        {exercise.mistakes.map((item) => <div className="warn" key={item}>{item}</div>)}
      </article>

      <p className="credit-line">
        Animation from{' '}
        <a href={EXERCISE_MEDIA_CREDIT.url}>{EXERCISE_MEDIA_CREDIT.name}</a>
        {' '}by {EXERCISE_MEDIA_CREDIT.author}, licensed under{' '}
        <a href={EXERCISE_MEDIA_CREDIT.licenseUrl}>{EXERCISE_MEDIA_CREDIT.license}</a>.
      </p>
    </div>
  );
}
