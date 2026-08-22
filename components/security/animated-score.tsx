"use client";

import { useState } from "react";
import CountUp from "react-countup";

export function AnimatedScore() {
  const [done, setDone] = useState(false);

  return (
    <>
      <CountUp end={98} duration={1.5} onEnd={() => setDone(true)} />
      {done ? "/100" : ""}
    </>
  );
}
