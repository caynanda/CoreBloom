import React from 'react';
import { EXERCISES } from '../data/exercises.js';
import ExerciseAnimation from './ExerciseAnimation.jsx';

export default function ContactSheet() {
  return (
    <div className="contact-sheet">
      <h1>Exercise animation contact sheet</h1>
      <p>Looping animations for every exercise in the library.</p>
      {EXERCISES.map((exercise) => (
        <section className="contact-card" key={exercise.id} id={exercise.id}>
          <h2>{exercise.name}</h2>
          <ExerciseAnimation exerciseId={exercise.id} label={`${exercise.name} animation`} />
        </section>
      ))}
    </div>
  );
}
