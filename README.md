# boss-issues
Issue Tracking for https://www.boss.dev

## Available Commands
```bash
npm run dev
```

## Issue #15: Ability to receive payments in crypto additionally

I feel like the boss.dev platform would be used more if you accepted payments and payed out to people in crypto. This could be easy, if using a service like bitpay.

### Implementation Plan
1. **Integrate BitPay SDK** - Add BitPay as a payment gateway
2. **Create Payment Endpoint** - POST `/api/crypto/payments`
3. **Handle Webhooks** - Configure BitPay webhook routes for `payment-received` and `payment-settled` events
4. **Update Database Schema** - Add `payment_method`, `crypto_currency`, `crypto_address`, and `transaction_hash` fields to the `payments` table
5. **Frontend Integration** - Add crypto payment option to the payment form
6. **Payout Functionality** - Implement crypto payouts to user wallets

### Technical Notes
- Use BitPay's REST API for creating payments
- Verify webhook signatures for security
- Support major cryptocurrencies: BTC, ETH, USDC, etc.
- Display crypto payment options alongside existing payment methods

_This feature will make the platform more accessible to the crypto community!_