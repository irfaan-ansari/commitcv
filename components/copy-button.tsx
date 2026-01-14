"use client";
import * as React from "react";
import { Button, buttonVariants } from "./ui/button";
import { useClipboard } from "@/hooks/use-clipboard";
import { VariantProps } from "class-variance-authority";
import { IconCircleCheck, IconCopy } from "@tabler/icons-react";

const CopyButton = ({
  text,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    text: string;
  }) => {
  const { copied, copy } = useClipboard();

  return (
    <Button {...props} onClick={() => copy(text)}>
      {copied ? (
        <IconCircleCheck className="size-3.5 text-emerald-600" />
      ) : (
        <IconCopy className="size-3.5" />
      )}
    </Button>
  );
};

export { CopyButton };
