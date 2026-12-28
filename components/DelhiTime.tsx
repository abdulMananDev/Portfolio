"use client";
import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

export default function DelhiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    const first = setTimeout(update, 0);
    const id = setInterval(update, 10000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return (
    <p className="tabular-nums">{time ? `${time} in Delhi` : "Delhi, India"}</p>
  );
}
