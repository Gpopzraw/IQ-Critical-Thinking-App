import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { verifyPayment } from '../services/payments';

export function PaymentResult() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [message, setMessage] = useState<string>('Verifying payment…');

  useEffect(() => {
    const ref = params.get('reference');
    if (!ref) {
      setStatus('failed');
      setMessage('Missing reference.');
      return;
    }
    (async () => {
      try {
        const data = await verifyPayment(ref);
        const s = data?.data?.status || data?.status;
        if (s === 'success') {
          setStatus('success');
          setMessage('Payment successful. Thank you!');
        } else {
          setStatus('failed');
          setMessage('Payment not successful.');
        }
      } catch (e: any) {
        setStatus('failed');
        setMessage(e?.message || 'Verification failed');
      }
    })();
  }, [params]);

  return (
    <div className="container">
      <header className="header">
        <h1>Payment Result</h1>
      </header>
      <main className="main">
        <div className="card">
          <p style={{ color: status === 'success' ? '#6ee7a8' : '#ff6a6a' }}>{message}</p>
          <Link to="/" className="btn" aria-label="Back to Home">Back to Home</Link>
        </div>
      </main>
    </div>
  );
}
