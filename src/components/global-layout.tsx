import Link from "next/link";
import { ReactNode } from "react";
import style from "./global-layout.module.css";

export default function GlobalLayout({ children }: { children: ReactNode }) {
  return (
    <div className={style.container}>
      <header className={style.header}>
        <Link href={"/"}>NEXT LAUNCHES</Link>
      </header>
      <main className={style.main}>{children}</main>
      <footer className={style.footer}>Copyright. JIGU.</footer>
    </div>
  );
}
