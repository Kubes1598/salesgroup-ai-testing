# Test Design — Salesgroup AI

## Scope
Web application: auth, onboarding, AI feature flows, checkout, API endpoints.

## Test Types
| Type | Tool | Goal |
|------|------|------|
| Functional / E2E | Playwright | Validate user journeys end-to-end |
| Load & Performance | Apache JMeter | Validate system under 100–500 concurrent users |
| API contract | Postman / Playwright request | Validate response schemas, status codes, headers |
| Security | Manual + WAF logs | Bot traffic, CORS, auth boundary |

## Entry Criteria
- Staging environment stable and seeded with test data
- Auth API responding with valid tokens
- Stripe test mode configured

## Exit Criteria
- All E2E tests passing in CI
- JMeter load test completed at 500 users with error rate < 0.1%
- No CRITICAL security findings open

## Risk Register
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| DB connection pool exhaustion at peak load | High | High | JMeter exposes; fix before launch |
| Stripe webhook lag under load | Medium | High | Soak test at 300 users |
| Bot traffic inflating test metrics | Medium | Medium | reCAPTCHA v3 + WAF rules |
