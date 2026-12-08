"use client";

import { useEffect, useState } from "react";

import { Button, Progress, ProgressLabel, ProgressValue } from "@/components";

export function ProgressLiveExample() {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const running = started && value < 100;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setValue((current) => Math.min(current + 10, 100));
    }, 400);
    return () => clearInterval(id);
  }, [running]);

  function start() {
    setValue(0);
    setStarted(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-start gap-4">
      <Progress value={value}>
        <ProgressLabel>{value === 100 ? "Upload complete" : "Uploading"}</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Button size="sm" variant="outline" onClick={start} disabled={running}>
        {value === 100 ? "Upload again" : "Start upload"}
      </Button>
    </div>
  );
}
