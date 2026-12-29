import React from 'react';
import { getExerciseMedia } from '../data/exerciseMedia.js';

export default function ExerciseAnimation({ exerciseId, label, compact = false, profile }) {
  const media = getExerciseMedia(exerciseId, profile);
  if (!media) {
    return <p className="muted">No animation is available for this move. Follow the cues below.</p>;
  }

  return (
    <figure className={`exercise-anim ${compact ? 'is-compact' : ''}`}>
      <img
        src={`/exercises/${media.mediaId}.webp`}
        alt={label || media.label}
        loading="lazy"
        decoding="async"
      />
      {media.match === 'nearest' && (
        <figcaption>Nearest match: {media.label}. Follow the cues for this move.</figcaption>
      )}
    </figure>
  );
}
