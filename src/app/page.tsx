'use client';

import Grid from '@/components/Grid';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>The Recursive Grid</h1>
      <p className={styles.subtitle}>Click · Ripple · Lock</p>
      <Grid />
      <p className={styles.footer}>
        divisible by 3 → right −1 &nbsp;·&nbsp; divisible by 5 → below +2 &nbsp;·&nbsp; ≥15 → locked
      </p>
    </main>
  );
}
