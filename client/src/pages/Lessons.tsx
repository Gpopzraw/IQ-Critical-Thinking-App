import React from 'react';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.05 },
  },
};

const card = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export function Lessons() {
  return (
    <motion.main
      className="main"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <motion.div
        className="cards"
        variants={container}
        initial="hidden"
        animate="show"
        style={{ display: 'grid', gap: 16 }}
      >
        <motion.div className="card" variants={card}>
          <h3 style={{ marginTop: 0 }}>Quick Start Tutorials</h3>
          <ol>
            <li>Choose a level (Beginner/Intermediate/Advanced).</li>
            <li>Open AI Demo and paste a prompt from the samples below.</li>
            <li>Iterate: ask “why?”, “show steps”, and “give 3 variations”.</li>
          </ol>
        </motion.div>

        <motion.div
          className="card"
          variants={card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginTop: 0 }}>Sample AI Prompts (Beginner)</h3>
          <ul>
            <li>"Suggest a 5-question pattern-recognition quiz for a 10-year-old. Provide answers and hints."</li>
            <li>"Create a story-based logic puzzle using fruits and animals. Include explanations."</li>
            <li>"Explain even vs odd numbers with 3 playful examples and a 5-question quiz."</li>
          </ul>
        </motion.div>

        <motion.div
          className="card"
          variants={card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginTop: 0 }}>Sample AI Prompts (Intermediate)</h3>
          <ul>
            <li>"Design a 10-minute critical thinking exercise on cause and effect with real-life scenarios."</li>
            <li>"Give 5 analogies that teach proportional reasoning, with step-by-step solutions."</li>
            <li>"Generate a reading comprehension passage with 6 inference questions and model answers."</li>
          </ul>
        </motion.div>

        <motion.div
          className="card"
          variants={card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginTop: 0 }}>Sample AI Prompts (Advanced)</h3>
          <ul>
            <li>"Craft 3 SAT-style logic games with increasing difficulty. Provide answer keys and solution paths."</li>
            <li>"Create a multi-step optimization puzzle (math + reasoning). Show constraints and final check."</li>
            <li>"Simulate a debate on technology ethics: present both sides, then ask 5 probing questions."</li>
          </ul>
        </motion.div>

        <motion.div
          className="card"
          variants={card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginTop: 0 }}>Tips</h3>
          <ul>
            <li>Ask for step-by-step reasoning and alternative methods.</li>
            <li>Request age-appropriate language and local context (e.g., Nigerian classroom examples).</li>
            <li>Translate outputs by switching the language at the top right.</li>
          </ul>
        </motion.div>
      </motion.div>
    </motion.main>
  );
}
