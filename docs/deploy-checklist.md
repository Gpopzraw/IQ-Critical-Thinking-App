# Deployment Checklist

Provide the following values as a text file when ready; we will apply them.

## Required (Backend)
- NODE_ENV: production
- PORT: 4000
- CORS_ORIGIN: https://YOUR_CLIENT_DOMAIN
- DEEPSEEK_API_KEY: sk-348cd5e0926749678af0c075e66be2db
- PAYSTACK_SECRET_KEY: sk_live_... (or sk_test_... for sandbox)
- PAYSTACK_BASE_URL: https://api.paystack.co
- PAYSTACK_CALLBACK_URL: https://YOUR_CLIENT_DOMAIN/payment/result

## Optional (Planned)
- DATABASE_URL: postgres://user:pass@host:5432/db
- REDIS_URL: redis://host:6379
- AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET
- SMTP_HOST, SMTP_USER, SMTP_PASS
- S3_BUCKET, S3_ACCESS_KEY, S3_SECRET_KEY

## Client (Build-time)
- VITE_API_BASE: https://YOUR_API_DOMAIN

## Paystack Dashboard
- Redirect/Callback URL: https://YOUR_CLIENT_DOMAIN/payment/result
- Webhook URL: https://YOUR_API_DOMAIN/api/payments/webhook

## Domains
- Client URL: https://YOUR_CLIENT_DOMAIN
- API URL: https://YOUR_API_DOMAIN
