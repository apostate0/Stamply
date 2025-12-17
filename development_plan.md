# Development Plan – Digital Punch Card Web App

## 1. Overview
The Digital Punch Card is a multi-tenant web application that replaces physical loyalty cards with a frictionless, mobile-first digital experience. Customers scan a QR code, receive stamps validated by staff, and earn rewards. Merchants gain retention analytics with near-zero operational overhead.

**Primary Goal:** Reach $1,000/month in recurring revenue by onboarding ~35 merchants at $29/month/location.

---

## 2. Core Principles
- **Zero Friction for Customers**: No app download, no account creation.
- **Fast for Staff**: Stamp validation must take <3 seconds.
- **Low Maintenance**: One shared codebase, multi-tenant architecture.
- **Sell Retention, Not Software**: Clear business value for merchants.

---

## 3. User Roles & Experiences

### 3.1 Admin (You)
- View all merchants
- Manage subscriptions
- Disable/enable accounts
- View aggregate stats

### 3.2 Merchant (Business Owner)
- Sign up & log in
- Upload logo
- Configure reward rules (e.g. Buy 9 Get 1)
- Set Staff PIN
- View daily stamp analytics
- Access QR code for their location

### 3.3 Customer
- Scan QR code (no login)
- View punch card with stamps
- Receive validated stamps
- See reward state (Free Item)
- Add card to Apple/Google Wallet (future phase)

---

## 4. Application Architecture

### 4.1 Multi-Tenant Model

**Key Concept:** One application serving many merchants with strict data isolation.

**Core Tables:**

- `merchants`
  - id (uuid)
  - name
  - slug
  - logo_url
  - staff_pin_hash
  - plan (starter | growth)
  - custom_domain (nullable)

- `customers`
  - id (uuid)
  - browser_fingerprint_id (string)
  - recovery_contact (email/phone, nullable)

- `cards`
  - id (uuid)
  - merchant_id
  - customer_id
  - stamp_count
  - reward_redeemed_count

- `stamps`
  - id (uuid)
  - card_id
  - created_at

- `wallet_passes`
  - id (uuid)
  - card_id
  - external_pass_id

All reads/writes are scoped by `merchant_id` via Supabase RLS.

---

## 5. URL & Domain Strategy

### 5.1 Default Access (MVP)
```
punchcard.com/s/{merchant-slug}
```

- Implemented via Next.js dynamic routes
- One SSL certificate

### 5.2 Premium Feature: Custom Subdomain / Domain

**Examples:**
- `loyalty.joescoffee.com`
- `joescoffee.punchcard.com`

**Implementation:**
- Vercel wildcard domains
- Edge Middleware maps domain → merchant
- Available on paid tiers only

**Value:**
- White-labeled experience
- Easy upsell

---

## 6. Key User Flows

### 6.1 Customer Identity & Card Tracking (No Login)

A **three-layer identity strategy** ensures frictionless use without data loss.

#### Layer 1: Invisible Browser ID (Default)
- On first scan, generate a random `browser_fingerprint_id`
- Store in `localStorage`
- Auto-create customer + card record

#### Layer 2: Wallet Hard Link (Persistent)
- On "Add to Wallet", embed `customer_id` in pass metadata
- Wallet card deep-links back to app
- Restores session even if browser storage is cleared

#### Layer 3: Emergency Recovery (Optional)
- Optional "Save my progress" CTA
- User enters phone/email
- Recovery contact linked to customer record

---

### 6.2 Customer Punch Flow (PIN-Based)
1. Customer scans QR code
2. Merchant card page loads
3. Browser ID resolved → card fetched or created
4. Customer taps "Add Stamp"
5. Staff enters PIN
6. Edge Function validates PIN + rate limits
7. Stamp recorded
8. Reward state updated

---

## 7. Feature Breakdown (MVP)

### 7.1 Merchant Dashboard
- Authentication
- Logo upload
- Reward configuration
- Staff PIN management
- QR code download

### 7.2 Customer Punch Card
- Mobile-optimized UI
- Stamp icons (e.g. coffee cups)
- Progress indicator
- Reward achieved state

### 7.3 Analytics
- Daily stamp count
- Simple total counters

---

## 8. Security & Abuse Prevention

### MVP Security Approach: Staff PIN
- 4-digit PIN known only to staff
- Required for each stamp
- Rate-limited attempts

**Why:**
- No hardware required
- Fast during rush hours
- Sufficient for early-stage validation

(Future enhancement: merchant-side QR scan.)

---

## 9. Tech Stack (Custom Code – React-Free)

Given recent severe vulnerabilities discovered in React/Next.js ecosystems, this project will use a **React-free, minimal-attack-surface stack** optimized for security, longevity, and performance.

### 9.1 Frontend 
- **TypeScript**
- **Tailwind CSS**

---

### 9.2 Backend / Data Layer
- **Supabase**
  - Postgres database
  - Row Level Security (RLS) for tenant isolation
  - Auth (merchant/admin only)
  - Edge Functions (Deno-based) for:
    - PIN validation
    - Rate limiting
    - Stamp issuance

---

### 9.3 Deployment & Infrastructure
- **Vercel**
  - Static + server-rendered Astro support
  - Edge Middleware for:
    - merchant resolution
    - custom domain mapping
- **Environment-based secrets**

---

### 9.4 Payments
- **Stripe**
  - Subscriptions per location
  - Trials & webhooks → Supabase

---

### 9.5 Wallet Integration (Phase 3)
- **PassKit API**
  - Apple Wallet / Google Wallet
  - Embedded `customer_id` for hard identity linking

---

## 10. Development Phases

### Phase 1 – First Dollar MVP (Week 1)
- Multi-tenant database
- Merchant signup & dashboard
- Customer punch card page
- Staff PIN validation
- QR code generation

**Goal:** Live test with 1 local business

---

### Phase 2 – Monetization (Week 2)
- Stripe subscription integration
- Trial logic (14 days)
- Account suspension on non-payment
- Admin dashboard

**Goal:** Charge first paying merchant

---

### Phase 3 – Stickiness & Scale (Week 3–4)
- Apple/Google Wallet integration
- Improved analytics
- UI polish
- Merchant onboarding automation

---

## 11. Beta Testing Plan

1. Partner with a friendly local cafe
2. Offer free lifetime access
3. Run 3–7 day live test
4. Collect:
   - Screenshots
   - Stamp counts
   - Merchant testimonial
5. Use proof to sell neighboring businesses

---

## 12. Success Metrics

### Product Metrics
- % of customers completing stamp
- Time to stamp completion
- Reward redemption rate

### Business Metrics
- Active merchants
- Monthly recurring revenue (MRR)
- Churn rate

---

## 13. Risks & Mitigations

| Risk | Mitigation |
|----|----|
| Customer fraud | Staff PIN validation |
| Merchant churn | Emphasize retention metrics |
| Feature creep | Strict MVP scope |
| Technical complexity | Low-code stack |

---

## 14. Competitive Feature Inspiration (Added from Market Leaders)

Based on existing platforms like **Stamp Me Loyalty**, the following features are proven to sell well to merchants. We selectively incorporate the *high-value, low-complexity* ideas while avoiding enterprise bloat.

### 14.1 Features to Adopt Immediately (Low Effort, High Perceived Value)

**Multiple Stamp Cards (per merchant)**  
Allow merchants to create more than one card (e.g., Coffee Card + Pastry Card). This increases stickiness and upsell potential without major technical complexity.

**Unlimited Users (Implicit)**  
No caps on customers. Market this clearly — merchants dislike limits.

**Activity Insights (Basic)**  
Show:
- Stamps today
- Stamps this week
- Rewards redeemed

This matches competitors’ *Basic Analytics* tiers and reinforces the “retention” pitch.

---

### 14.2 Features to Add in Phase 3–4 (Differentiators vs Big Platforms)

**Birthday Club (Email-Only MVP)**  
Instead of full SMS automation, allow customers to optionally enter an email for birthday rewards. Much cheaper than SMS but very attractive to merchants.

**Lapsed Customer Indicator (Lightweight)**  
Flag customers who haven’t earned a stamp in X days. No automation needed initially — just a count.

**Scratch & Win (Web-Based)**  
Simple JavaScript-based scratch card after a completed reward. No app required, but feels “premium.”

---

### 14.3 Features to Explicitly Avoid (for Now)

These are expensive, complex, or unnecessary for SMBs at launch:
- SMS marketing (high cost, compliance overhead)
- Push notifications (requires app installation)
- Hardware-based stamp methods (StampPods, NFC)
- Deep POS integrations
- Dedicated account managers

Avoiding these keeps margins high and the product simple.

---

## 15. Pricing & Positioning Strategy (Competitive)

### Recommended Pricing (Undercut + Simplicity)

**Starter – $29/month**  
- Single location
- 1–2 stamp cards
- Unlimited users
- Staff PIN stamping
- Basic analytics

**Growth – $49/month (Future)**  
- Everything in Starter
- Multiple stamp cards
- Multiple staff pins
- Wallet integration
- Birthday Club (email)
- Lapsed customer stats

This positions the product **below Lite competitors** while feeling purpose-built and modern.

---

## 16. Positioning Against Existing Players

| Big Platforms (e.g., Stamp Me) | Your Product |
|-------------------------------|--------------|
| Feature-heavy | Focused & simple |
| App required | No app needed |
| Expensive tiers | Flat, honest pricing |
| SMB overwhelm | Built for busy staff |

Your unfair advantage is **speed, simplicity, and local selling**, not feature parity.

---

## 15. Summary
This plan prioritizes speed to revenue, simplicity, and real-world usability. By validating demand with a minimal yet polished MVP, the Digital Punch Card can reach $1,000/month quickly while laying the groundwork for scalable retention software.

