import React from 'react';
import { PayButton } from '../components/PayButton';

export function Pricing() {
  return (
    <main className="main">
      <section className="cards">
        <div className="card">
          <h3>Free</h3>
          <p>Basic levels and limited AI usage.</p>
        </div>
        <div className="card">
          <h3>Monthly</h3>
          <p>Full access to levels, unlimited practice, and AI assistance.</p>
          <PayButton email="demo@example.com" amountNgn={2000} label="Subscribe Monthly (₦2,000)" />
        </div>
        <div className="card">
          <h3>Annual</h3>
          <p>Save more with a yearly plan.</p>
          <PayButton email="demo@example.com" amountNgn={20000} label="Subscribe Annual (₦20,000)" />
        </div>
      </section>
    </main>
  );
}
