# Configuration

Create a `server/.env` file based on `server/.env.example`.

Required variables:
- NODE_ENV=development
- PORT=4000
- CORS_ORIGIN=*
- DEEPSEEK_API_KEY=your_deepseek_api_key_here

Paystack (Nigerian Payments):
- PAYSTACK_SECRET_KEY=sk_test_24921b68fc71b827f62268312fa5658bdd572d39
- PAYSTACK_BASE_URL=https://api.paystack.co
- PAYSTACK_CALLBACK_URL=http://localhost:5173/payment/result

Notes:
- For production, set PAYSTACK_CALLBACK_URL to your deployed client URL, e.g., https://app.example.com/payment/result
- Configure the same callback in your Paystack dashboard (Redirect/Callback URL)

Security notes:
- Never commit `.env` to source control.
- Store production secrets in a secure vault (e.g., AWS Secrets Manager, Azure Key Vault).
- Rotate keys regularly.
