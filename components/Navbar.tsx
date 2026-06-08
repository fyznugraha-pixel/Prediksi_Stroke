"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 20);

      // Kalau masih di paling atas, navbar tetap muncul
      if (currentScrollY <= 10) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Scroll ke bawah -> sembunyi
      if (diff > 3) {
        setIsVisible(false);
      }

      // Scroll ke atas sedikit dari mana pun -> muncul
      if (diff < -3) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`nav-shell ${isVisible ? "nav-show" : "nav-hide"} ${
        isScrolled ? "nav-scrolled" : ""
      }`}
    >
      <nav className="navbar">
        <Link href="/" className="brand">
          <span>
            <strong>StrokeRisk</strong>
            <small>Data Mining Dashboard</small>
          </span>
        </Link>

        <div className="nav-links">
          <Link href="/">Dashboard</Link>
          <Link href="/predict">Prediksi</Link>
          <Link href="/visualisasi">Visualisasi</Link>
        </div>
      </nav>
    </header>
  );
}