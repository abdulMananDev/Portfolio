"use client";
import type { CSSProperties } from "react";
import { skin } from "@/lib/skin";
import { clock, compare, FROM, TO } from "../hours/time";
import { useMinute } from "../hours/useMinute";
import Skyline from "./Skyline";
import css from "./footer.module.css";

const INK = "#0e0e12";
const RISE = 5.5;
const SET = 18.75;

/** The sky over Delhi, in colours the islands already use */
function skyAt(h: number) {
  if (h < RISE || h >= SET)
    return skin(["#0d1680", "#ffffff"], ["#0d1875", "#ffffff"]);
  if (h < 7.5) return skin(["#f7b6cf", INK], ["#4a1230", "#ffd3e4"]);
  if (h < 16.5) return skin(["#bfe3f2", INK], ["#0b2f42", "#d3eefa"]);
  return skin(["#ff4b1f", INK], ["#3a1206", "#ffc4ae"]);
}

export default function DelhiNow() {
  const minute = useMinute();
  // Noon until the real time is known
  const h = minute
    ? compare("Asia/Kolkata", new Date(minute * 60000)).delhi
    : 12;
  const dark = h < RISE || h >= SET;
  // How far the sun, or the moon, has crossed the sky
  const across = dark
    ? ((h - SET + 24) % 24) / (24 - SET + RISE)
    : (h - RISE) / (SET - RISE);

  return (
    <div
      className={`skin ${css.sky}`}
      style={
        {
          ...skyAt(h),
          "--across": across.toFixed(3),
          "--up": Math.sin(across * Math.PI).toFixed(3),
        } as CSSProperties
      }
      data-dark={dark || undefined}
    >
      {dark && <div className={css.stars} aria-hidden />}
      <div className={css.orb} aria-hidden />
      {!dark && (
        <svg viewBox="0 0 200 200" className={css.kite} aria-hidden>
          <path d="M60 4L108 60L60 128L12 60Z" fill="#c8102e" />
          <path d="M60 4L108 60H12Z" fill="#ffc72e" />
          <path
            d="M60 128L78 160L66 176L92 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      )}
      <div className={`gutter ${css.words}`}>
        <p className="display">
          {minute ? (
            <>
              <span className="block">{clock(h)}</span> in Delhi
            </>
          ) : (
            "Delhi, India"
          )}
        </p>
        {minute > 0 && (
          <p className={css.status}>
            {h >= FROM && h < TO
              ? "Good time to write to me."
              : "I'm back at 7am. Your message will be waiting."}
          </p>
        )}
      </div>
      <Skyline className={css.city} />
    </div>
  );
}
