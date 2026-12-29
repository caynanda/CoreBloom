import React from 'react';
import { EXERCISES } from '../data/exercises.js';
import { FigureStage } from './Figure.jsx';

export default function ContactSheet() {
  return (
    <div className="contact-sheet">
      <h1>Exercise visual contact sheet</h1>
      <p>Start and end positions for every exercise in the library.</p>
      {EXERCISES.map((exercise) => (
        <section className="contact-card" key={exercise.id} id={exercise.id}>
          <h2>{exercise.name}</h2>
          <div className="contact-pair">
            <div>
              <div className="kicker">Start</div>
              <FigureStage poseKey={exercise.pose} exerciseId={exercise.id} phase="start" label={`${exercise.name} start`} />
            </div>
            <div>
              <div className="kicker">End</div>
              <FigureStage poseKey={exercise.pose} exerciseId={exercise.id} phase="end" label={`${exercise.name} end`} />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
