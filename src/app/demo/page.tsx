"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../page.module.css';

export default function DemoPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    // プロモーション録画用に、ロード時間だけ少し演出して決済をスキップ
    await new Promise((resolve) => setTimeout(resolve, 800));
    router.push('/draw');
  };

  return (
    <main className={styles.hero}>
      <h1 className={styles.title}>Unveil Your Destiny</h1>
      <p className={styles.subtitle}>
        Experience an authentic, luxurious Japanese Omikuji fortune telling ritual, entirely digital and globally accessible. With just one tap, reveal what the future holds for you.
      </p>

      <div className={styles.features}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>⛩️</div>
          <h3 className={styles.featureTitle}>Authentic Wisdom</h3>
          <p className={styles.featureDesc}>Revered fortunes modeled after ancient Japanese shrine tradition.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>✨</div>
          <h3 className={styles.featureTitle}>Premium UX</h3>
          <p className={styles.featureDesc}>Enjoy a visually stunning, gamified revelation experience.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>💳</div>
          <h3 className={styles.featureTitle}>Apple/Google Pay</h3>
          <p className={styles.featureDesc}>Checkout instantly and securely with your mobile wallet.</p>
        </div>
      </div>

      <button className={styles.ctaButton} onClick={handleCheckout} disabled={isLoading}>
        {isLoading ? "Preparing Ritual..." : "Experience Now - $2.99"}
      </button>
    </main>
  );
}
