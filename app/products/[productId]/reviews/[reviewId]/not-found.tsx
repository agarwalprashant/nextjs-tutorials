'use client';
import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();
  return (
    <div>
      <h1>Review Not Found for {pathname}</h1>
    </div>
  );
}