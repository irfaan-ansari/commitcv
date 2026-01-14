"use client";
import { useTransition } from "react";
import { Button } from "./ui/button";
import { refresh } from "@/lib/github";
import { IconRefresh } from "@tabler/icons-react";

const RefreshButton = ({ className }: { className?: string }) => {
  const [isPending, startTransition] = useTransition();

  const handleRefresh = () => {
    startTransition(async () => {
      await refresh(["contributions", "profile", "languages", "repositories"]);
    });
  };
  return (
    <Button
      size="xs"
      variant="secondary"
      disabled={isPending}
      onClick={handleRefresh}
      className={className}
    >
      <span> Refresh</span>
      <IconRefresh className={`size-3.5 ${isPending ? "animate-spin" : ""}`} />
    </Button>
  );
};

export default RefreshButton;
