import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getExerciseById } from '../data/exercises.js';
import { FigureStage } from './Figure.jsx';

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
      <p className="muted">Start and end positions, plus a looping figure so you can check the path of the movement.</p>

      <div className="pose-pair">
        <article className="card">
          <div className="kicker">Start</div>
          <FigureStage poseKey={exercise.pose} exerciseId={exercise.id} phase="start" label={`${exercise.name} start`} />
        </article>
        <article className="card">
          <div className="kicker">End</div>
          <FigureStage poseKey={exercise.pose} exerciseId={exercise.id} phase="end" label={`${exercise.name} end`} />
        </article>
      </div>

      <article className="card">
        <div className="kicker">Looping motion</div>
        <FigureStage poseKey={exercise.pose} exerciseId={exercise.id} phase="loop" label={`${exercise.name} motion`} />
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
    </div>
  );
}
