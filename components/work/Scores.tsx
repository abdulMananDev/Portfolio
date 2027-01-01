"use client";
import { useState } from "react";
import css from "./work.module.css";

const leads = [
  ["Northwind", 0.9312],
  ["Halden Foods", 0.7448],
  ["Brightside", 0.5127],
  ["Oak & Rye", 0.3361],
  ["Larkfield", 0.1874],
] as const;

/** The same five scores, as the model gives them and as people read them. */
export default function Scores() {
  const [picture, setPicture] = useState(true);
  return (
    <div>
      <div role="group" aria-label="Show the scores as" className={css.pair}>
        <button
          type="button"
          aria-pressed={!picture}
          onClick={() => setPicture(false)}
        >
          Raw scores
        </button>
        <button
          type="button"
          aria-pressed={picture}
          onClick={() => setPicture(true)}
        >
          Picture
        </button>
      </div>
      <ol className={css.scores} data-picture={picture}>
        {leads.map(([name, score], i) => (
          <li key={name} style={{ "--part": score } as React.CSSProperties}>
            <span>{name}</span>
            <span>{picture ? i === 0 && "Call first" : score}</span>
          </li>
        ))}
      </ol>
      <p className={css.note}>The leads here are made up.</p>
    </div>
  );
}
