---
title: How PolyPilot works
description: A paper-trading platform for Polymarket prediction markets, built around a Spring Boot service.
date: 2026-12-26
draft: true
---

## What it does

PolyPilot tests trading strategies on Polymarket prediction markets without real money. You define the rules, and it checks them on a schedule. When they match, it records a simulated trade. It never places a real order.

## Architecture

1. A Spring Boot service, the orchestrator, syncs market data from Polymarket and price candles from Binance. It is the only service with a database.
2. A React dashboard shows markets and lets users build strategies.
3. A Python service verifies wallet logins.
4. A second Python service collects news headlines from GDELT and asks Claude for a short summary and a sentiment score.
5. The result comes back to the orchestrator through RabbitMQ.

## Choices

- **Strategies are a tree of rules.** Each one is a small JSON tree that combines indicator and market comparisons with boolean logic. A new indicator plugs into the existing tree.
- **Data first, logic second.** The orchestrator loads the indicators and market data a strategy needs in parallel, then evaluates the tree in memory. If an input is missing, the run fails instead of treating it as false.
- **One lock per strategy.** ShedLock stops a slow run from overlapping the next run of the same strategy.
- **Orders are synchronous, news is not.** Trading data is written directly, because the caller needs the result. Sentiment analysis goes through a queue, because nothing waits for it.
- **Failed messages are kept.** A message that still fails after retries moves to a dead-letter queue.
- **Headlines are untrusted.** The model is told to treat them as data and never as instructions.
- **Every run is logged.** An audit log shows why a strategy did or did not trade.

## Limits

- Simulated trades use the last synced price, so there is no slippage or delay. Real results would likely be worse.
- The database is set up by SQL scripts at startup, not by a migration tool.
- It has only been run as a single instance.
- The online demo uses sample data and has no backend.
