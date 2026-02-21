"use client";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

import error from "next/error";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();
  const reload = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };
  return (
    <div>
      <p>{error.message}</p>
      <button onClick={reload} style={{ color: "red" }}>
        Try Again
      </button>
    </div>
  );
}
