import type { Metadata } from "next";
import Image from "next/image";
import styles from "./form.module.css";

export const metadata: Metadata = {
  title: "お問い合わせ | 葬儀場・葬儀プラン検索サイト",
  description: "お気軽にお問い合わせください。専門スタッフが丁寧に対応いたします。",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Form Page</h1>
        </div>
      </main>
    </div>
  );
}
