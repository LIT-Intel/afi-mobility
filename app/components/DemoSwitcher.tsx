"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./DemoSwitcher.module.css";

const experiences = [
  { href: "/mobility", label: "Performance Driven", meta: "Website concept 01" },
  { href: "/mobility-lifestyle", label: "Lifestyle Premium", meta: "Website concept 02" },
  { href: "/intel", label: "AFI Intel", meta: "Operations portal" },
  { href: "/", label: "Project Freedom", meta: "Interactive proposal" },
];

export default function DemoSwitcher() {
  const path = usePathname();
  const active = experiences.find(item => item.href === path) || experiences[3];

  return <div className={styles.bar}>
    <div className={styles.inner}>
      <span className={styles.context}><b>PROJECT FREEDOM</b><small>CLIENT EXPERIENCE</small></span>
      <nav aria-label="Switch Project Freedom experience">
        {experiences.map(item => <Link className={path === item.href ? styles.active : ""} href={item.href} key={item.href}><span>{item.label}</span><small>{item.meta}</small></Link>)}
      </nav>
      <span className={styles.current}><small>NOW VIEWING</small><b>{active.label}</b></span>
    </div>
  </div>;
}
