"use client";
import { useState } from "react";
import styles from "./page.module.css";

type Fortune = {
  id: string;
  rarity: "Super Daikichi (超大吉)" | "Daikichi (大吉)" | "Chukichi (中吉)" | "Shokichi (小吉)" | "Kyo (凶)";
  titleJapanese: string;
  waka: string;
  wakaTranslation: string;
  description: string;
  romance: string;
  business: string;
  wellness: string;
  luckyColor: string;
};

const FORTUNES: Fortune[] = [
  { 
    id: "1", 
    rarity: "Super Daikichi (超大吉)", 
    titleJapanese: "超大吉", 
    waka: "雲流るる 天の広野を 翔る鳥 翼に受くる 日の光かな",
    wakaTranslation: "Like a bird soaring across the vast heavenly plains where clouds flow, its wings catching the glorious light of the sun.",
    description: "An incredibly rare alignment of fate. The heavens have opened to pour uninterrupted blessings upon your path. What seemed impossible yesterday will effortlessly materialize tomorrow.",
    romance: "A cosmic connection awaits. True love will blossom intensely, unbound by logic or hesitation.",
    business: "Phenomenal success. Taking bold, unprecedented risks now will yield wealth beyond your imagination.",
    wellness: "Radiant vitality. Both physical strength and mental clarity are at their absolute peak.",
    luckyColor: "Aurum Gold (黄金色)"
  },
  { 
    id: "2", 
    rarity: "Daikichi (大吉)", 
    titleJapanese: "大吉", 
    waka: "春風に 氷とけゆく 谷の水 やがて海辺へ 溢れ出づらむ",
    wakaTranslation: "In the spring breeze, the ice melts. The valley waters will soon overflow, reaching the vast shores of the sea.",
    description: "Excellent fortune. The hardships and frozen obstacles of your past are finally melting away. A period of unstoppable momentum and expansion is beginning.",
    romance: "Warm winds bring affection. A distant heart will thaw and turn steadily towards you.",
    business: "Efforts finally compound into fortune. Trust your current trajectory; major recognition is near.",
    wellness: "Deep restoration. Stress washes away, leaving you refreshed and profoundly energetic.",
    luckyColor: "Crimson Red (真紅)"
  },
  { 
    id: "3", 
    rarity: "Chukichi (中吉)", 
    titleJapanese: "中吉", 
    waka: "山陰の 岩間に隠る 若草も 露の恵みに 萌えいづるなり",
    wakaTranslation: "Even the young grass hidden in the rock crevices in the mountain's shadow begins to sprout, blessed by the morning dew.",
    description: "Moderate, steady fortune. Your progress may seem hidden or slow, but invisible blessings are nurturing your roots. Patience and quiet resilience are the keys.",
    romance: "A subtle attraction slowly deepens into a fierce bond. Do not rush; let it grow naturally.",
    business: "Focus on the foundations. Consistent, unglamorous work will soon blossom into stable success.",
    wellness: "Minor ailments will heal. Prioritize rest, hydration, and long walks in nature.",
    luckyColor: "Forest Green (深緑)"
  },
  { 
    id: "4", 
    rarity: "Shokichi (小吉)", 
    titleJapanese: "小吉", 
    waka: "夕暮れの 鐘の音遠く 響きつつ 迷路の霧に 灯火の見ゆ",
    wakaTranslation: "As the evening bell echoes softly in the distance, a small lantern light appears through the fog of the maze.",
    description: "Small but vital fortune. You are currently wandering in uncertainty, but a guiding light is provided. It may not be a grand revelation, but it is exactly what you need to take the next safe step.",
    romance: "Misunderstandings obscure the truth. Clear communication—like a flickering lantern—will save the bond.",
    business: "Proceed with caution. Small, calculated steps will prevent disaster. Avoid trusting overly good deals.",
    wellness: "Your energy is fragile. Avoid strenuous activities and guard your mental peace from chaotic environments.",
    luckyColor: "Silver Gray (銀鼠)"
  },
  { 
    id: "5", 
    rarity: "Kyo (凶)", 
    titleJapanese: "凶", 
    waka: "嵐吹く 野辺にただよう 枯葉かな 散りてまた散る 定めなるらむ",
    wakaTranslation: "A withered leaf drifting in the storm-swept moor. It falls, and falls again—such seems to be its fate.",
    description: "Severe misfortune. Dark clouds gather, and chaotic winds threaten to uproot your hard work. This is a time of spiritual trial. You must remain grounded and avoid making impulsive decisions out of fear.",
    romance: "A period of heartbreak or deep disconnect. Clinging to what is lost will only prolong the pain.",
    business: "Disruption and loss are likely. Protect what you have; do not expand or trust strangers.",
    wellness: "Sudden illness or deep fatigue. You must stop everything and prioritize healing immediately.",
    luckyColor: "Obsidian Black (漆黒)"
  }
];

export default function DrawPage() {
  const [isShaking, setIsShaking] = useState(false);
  const [fortune, setFortune] = useState<Fortune | null>(null);
  
  const drawFortune = () => {
    setIsShaking(true);
    setFortune(null);
    
    setTimeout(() => {
      setIsShaking(false);
      // Rare chance logic (1% Super Daikichi, 10% Daikichi, 40% Chukichi, 30% Shokichi, 19% Kyo)
      const rand = Math.random();
      let roll;
      if (rand < 0.01) roll = 0; // Super
      else if (rand < 0.11) roll = 1; // Daikichi
      else if (rand < 0.51) roll = 2; // Chukichi
      else if (rand < 0.81) roll = 3; // Shokichi
      else roll = 4; // Kyo
      
      setFortune(FORTUNES[roll]);
    }, 2500);
  };

  const handleReroll = () => {
    // Upsell logic for tying the bad luck
    alert("This will direct the user to a discounted $0.99 Stripe checkout to instantly 'tie' the Kyo and draw again!");
    setFortune(null);
  };

  const handleDownload = () => {
    // Generate an elegant composite image
    const canvas = document.createElement("canvas");
    const width = 1080;
    const height = 1920; 
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Helper for wrapping text
    const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
      const words = text.split(' ');
      let line = '';
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          ctx.fillText(line, x, y);
          line = words[n] + ' ';
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, x, y);
      return y + lineHeight;
    };

    const bgImage = new Image();
    bgImage.crossOrigin = "Anonymous";
    bgImage.src = "/solemn_shrine.png";
    bgImage.onload = () => {
      // Draw Shrine background covering the canvas
      const ratio = Math.max(width / bgImage.width, height / bgImage.height);
      const bgW = bgImage.width * ratio;
      const bgH = bgImage.height * ratio;
      ctx.drawImage(bgImage, (width - bgW) / 2, (height - bgH) / 2, bgW, bgH);

      // Super dark overlay to make text highly readable
      ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
      ctx.fillRect(0, 0, width, height);

      const fgImage = new Image();
      fgImage.crossOrigin = "Anonymous";
      fgImage.src = "/omamori_gold.png";
      fgImage.onload = () => {
        // Draw Omamori at the top center
        const targetFgWidth = 400; // Smaller size to leave room for text
        const fgRatio = targetFgWidth / fgImage.width;
        const fgH = fgImage.height * fgRatio;
        const imgY = 120;
        ctx.drawImage(fgImage, (width - targetFgWidth) / 2, imgY, targetFgWidth, fgH);

        let currentY = imgY + fgH + 120;

        ctx.textAlign = "center";
        ctx.shadowColor = "rgba(0,0,0,0.8)";
        ctx.shadowBlur = 8;
        
        // Title (e.g. Daikichi)
        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 80px 'Noto Serif JP', sans-serif";
        ctx.fillText(fortune?.titleJapanese || "", width / 2, currentY);
        currentY += 100;

        // Waka Translation
        ctx.fillStyle = "#fff";
        ctx.font = "italic 32px 'Noto Serif JP', serif";
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        currentY = wrapText(`"${fortune?.wakaTranslation || ""}"`, width / 2, currentY, 850, 45);
        currentY += 60;

        // Main Description
        ctx.fillStyle = "#fff";
        ctx.font = "34px 'Noto Serif JP', sans-serif";
        currentY = wrapText(fortune?.description || "", width / 2, currentY, 850, 50);
        currentY += 80;

        // Detailed Advices
        ctx.textAlign = "left";
        const startX = 120;
        
        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 34px sans-serif";
        ctx.fillText("Romance:", startX, currentY);
        ctx.fillStyle = "#fff";
        ctx.font = "34px sans-serif";
        currentY = wrapText(fortune?.romance || "", startX + 200, currentY, 650, 45);
        currentY += 30;

        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 34px sans-serif";
        ctx.fillText("Business:", startX, currentY);
        ctx.fillStyle = "#fff";
        ctx.font = "34px sans-serif";
        currentY = wrapText(fortune?.business || "", startX + 200, currentY, 650, 45);
        currentY += 30;

        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 34px sans-serif";
        ctx.fillText("Wellness:", startX, currentY);
        ctx.fillStyle = "#fff";
        ctx.font = "34px sans-serif";
        currentY = wrapText(fortune?.wellness || "", startX + 200, currentY, 650, 45);
        
        ctx.fillStyle = "#D4AF37";
        ctx.font = "bold 34px sans-serif";
        ctx.fillText("Color:", startX, currentY + 30);
        ctx.fillStyle = "#fff";
        ctx.font = "34px sans-serif";
        wrapText(fortune?.luckyColor || "", startX + 200, currentY + 30, 650, 45);

        // Download!
        const url = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = url;
        a.download = `Sacred-Fortune-${fortune?.titleJapanese}.png`;
        a.click();
      };
    };
  };

  return (
    <main className={styles.main}>
      {!fortune ? (
        <div className={styles.introSection}>
          <h1 className={styles.title}>The Oracle Awaits</h1>
          <p className={styles.subtitle}>
            Your payment is confirmed. Shake the sacred cylinder. Let the universe align to reveal your destiny.
          </p>

          <div className={styles.omikujiContainer}>
            <div className={`${styles.cylinder} ${isShaking ? styles.shaking : ""}`}></div>
          </div>

          <button className={styles.button} onClick={drawFortune} disabled={isShaking}>
            {isShaking ? "Reading the Stars..." : "Draw Your Fortune"}
          </button>
        </div>
      ) : (
        <div className={styles.resultCard}>
          <div className={styles.rarity}>{fortune.rarity}</div>
          <h2 className={styles.fortuneTitle}>{fortune.titleJapanese}</h2>
          
          <div className={styles.wakaSection} style={{ fontStyle: "italic", marginBottom: "2rem", color: "var(--accent-gold)", borderLeft: "2px solid var(--accent-gold)", paddingLeft: "1rem" }}>
            <p style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>&quot;{fortune.waka}&quot;</p>
            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>{fortune.wakaTranslation}</p>
          </div>

          <p className={styles.description}>{fortune.description}</p>
          
          <div style={{ textAlign: "left", marginBottom: "2rem", background: "rgba(0,0,0,0.3)", padding: "1.5rem", borderRadius: "8px" }}>
            <p style={{ marginBottom: "0.5rem" }}><strong style={{ color: "var(--accent-gold)" }}>💖 Romance:</strong> {fortune.romance}</p>
            <p style={{ marginBottom: "0.5rem" }}><strong style={{ color: "var(--accent-gold)" }}>💼 Business:</strong> {fortune.business}</p>
            <p style={{ marginBottom: "0.5rem" }}><strong style={{ color: "var(--accent-gold)" }}>🌿 Wellness:</strong> {fortune.wellness}</p>
            <p><strong style={{ color: "var(--accent-gold)" }}>🎨 Lucky Color:</strong> {fortune.luckyColor}</p>
          </div>
          
          {fortune.rarity === "Kyo (凶)" ? (
            <div className={styles.rerollContainer}>
              <p className={styles.rerollText}>
                The stars cast a dark shadow today. In Japanese tradition, you can &quot;tie&quot; a terrible fortune to a sacred tree, leaving the bad luck behind so you can walk free.
              </p>
              <button className={styles.rerollButton} onClick={handleReroll}>
                Tie Fortune & Purify ($0.99)
              </button>
            </div>
          ) : (
            <div className={styles.rerollContainer}>
              <p className={styles.rerollText}>
                Your fortune is sealed. Download your exclusive digital Omamori (Lucky Charm) to your device to carry this blessing with you.
              </p>
              <button className={styles.button} style={{ padding: "0.8rem 2rem", fontSize: "1rem" }} onClick={handleDownload}>
                  Download Digital Charm
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
