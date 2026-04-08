"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function LandingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      const data = await res.json();
      
      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        // Fallback for development (if Stripe isn't configured yet)
        console.warn("No Stripe URL returned, falling back to local draw page");
        router.push('/draw');
      }
    } catch (e) {
      console.error(e);
      // In development fallback to draw page
      router.push('/draw');
    } finally {
      setIsLoading(false);
    }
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
