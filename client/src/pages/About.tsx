import React from 'react';

export function About() {
  return (
    <main className="main">
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>About the App</h3>
        <p>
        This platform is designed to accelerate IQ and critical thinking skills for learners of all ages—children, teens, and adults alike. It achieves this by integrating carefully structured, research-backed curricula with advanced AI-driven coaching that adapts to each individual’s unique learning pace and style. Learners engage with interactive, gamified practice exercises and real-time feedback, fostering deeper understanding and retention. The content is thoughtfully segmented into three proficiency tiers—Beginner, Intermediate, and Advanced—ensuring a clear, progressive pathway that builds foundational skills before advancing to complex reasoning challenges. This multi-level approach empowers users to steadily improve their analytical thinking, problem-solving, and decision-making abilities, equipping them with cognitive tools essential for academic success and real-world problem solving.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Our Mission</h3>
        <p>
          Make high‑quality reasoning education accessible globally—multilingual, culturally relevant, and
          engaging enough for personal study, schools, and institutions.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>What You Get</h3>
        <ul>
          <li>Adaptive assessments that calibrate to the learner.</li>
          <li>Guided practice powered by AI for instant feedback.</li>
          <li>Lesson tracks for logic, pattern recognition, verbal reasoning, and problem solving.</li>
          <li>Planned AR/VR experiences for immersive learning modules.</li>
          <li>Institutional features (admin analytics, cohorts) planned for rollout.</li>
        </ul>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Technology</h3>
        <ul>
          <li>Frontend: React + Vite with responsive UI and i18n.</li>
          <li>Backend: Node/Express (TypeScript) with secure server‑side integrations.</li>
          <li>AI: DeepSeek API for real‑time reasoning assistance.</li>
          <li>Payments: Paystack integration (Nigeria). Demo uses mock mode until live keys are provided.</li>
          <li>Cross‑platform: Web (now), Desktop via Tauri, Mobile via Capacitor (scaffolded).</li>
        </ul>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Languages</h3>
        <p>Hausa, Igbo, Yoruba, Pidgin, English, French, Spanish, Arabic.</p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Monetization</h3>
        <p>
          Free tier plus premium subscriptions for full content and AI depth. Supports local Nigerian
          payments via Paystack and can extend to other processors.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Author & Company</h3>
        <p>
          Built and authored by <strong>Haroon</strong> for <strong>NAPAAS Nigeria</strong>.
        </p>
        <ul>
          <li>Email: <a href="mailto:haroon@napaas.org.ng">haroon@napaas.org.ng</a></li>
          <li>Phone: <a href="tel:+2347088886028">+2347088886028</a></li>
          <li>Address: Plot 4, Central Dawaki Police Station, Dawaki, Abuja</li>
          <li>Company: NAPAAS Nigeria</li>
          <li>Website: <a href="https://www.napaas.org.ng" target="_blank" rel="noreferrer">www.napaas.org.ng</a></li>
        </ul>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Contact & Partnerships</h3>
        <p>
          We welcome pilots with schools, NGOs, and ministries of education. Once you provide your official
          contact information, it will appear here for partners and sponsors.
        </p>
      </div>
    </main>
  );
}
