# Salesgroup AI — Test Design, E2E & Load Testing

Formal test design, Playwright E2E automation, and JMeter load testing covering auth, checkout, and AI feature flows on the Salesgroup AI platform.

## What's in this repo

| Path | Contents |
|------|----------|
| `docs/test-design.md` | Test design document — scope, types, entry/exit criteria, risk register |
| `tests/auth.spec.ts` | Playwright E2E: auth flow |
| `tests/checkout.spec.ts` | Playwright E2E: checkout path |
| `tests/ai-feature.spec.ts` | Playwright E2E: AI feature interactions |
| `jmeter/salesgroup-load.jmx` | JMeter test plan — 100→500 concurrent users |
| `playwright.config.ts` | Playwright config |

## Results

| Metric | Value |
|--------|-------|
| Concurrent users sustained | 500 |
| Bot attacks reduced | 85% |
| p95 at peak load | 742 ms |
| Bottlenecks caught pre-launch | 2 (DB pool, webhook lag) |

## Stack

Playwright · Apache JMeter · Postman · Jenkins · GitHub Actions · WAF · reCAPTCHA v3

## Platform

Salesgroup AI is currently in development — [salesgroup.ai](https://salesgroup.ai)
