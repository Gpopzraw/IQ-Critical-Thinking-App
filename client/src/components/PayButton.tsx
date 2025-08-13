import React, { useState } from 'react';
import { initPayment } from '../services/payments';

export function PayButton({ email, amountNgn, label = 'Buy Now' }: { email: string; amountNgn: number; label?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onPay = async () => {
    setLoading(true);
    setError(null);
    try {
      const { authorization_url } = await initPayment({ email, amountNgn });
      window.location.href = authorization_url; // Redirect to Paystack checkout
    } catch (e: any) {
      setError(e?.message || 'Payment init failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button className="btn primary" onClick={onPay} disabled={loading} aria-label="Pay now">
        {loading ? 'Processing…' : label}
      </button>
      {error && <div style={{ color: '#ff6a6a', marginTop: 8 }}>{error}</div>}
    </div>
  );
}
