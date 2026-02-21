"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./styles.css";
import { useState } from "react";

const navLinks = [
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
  { name: "Forgot Password", href: "/forgot-password" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [input,setInput] = useState("");
  return (
    <div>
        <div>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type something..." />
            <p>You typed: {input}</p>
        </div>
      <nav>
        <ul>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={isActive ? "font-bold underline" : ""}
                //   style={{ fontWeight: "bold", textDecoration: isActive ? "underline" : "none" }}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <main>{children}</main>
    </div>
  );
}
