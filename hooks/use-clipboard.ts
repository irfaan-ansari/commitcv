"use client";
import React from "react";

export const useClipboard = (duration: number = 1500) => {
  const [copied, setCopied] = React.useState(false);

  const copy = React.useCallback(
    (text: string) => {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), duration);
        })
        .catch((error) => {
          console.error("Failed to copy:", error);
          setCopied(false);
        });
    },
    [duration]
  );

  return { copied, copy };
};
