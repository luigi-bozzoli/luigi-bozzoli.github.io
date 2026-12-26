---
title: How BrawlStats works
description: A serverless AWS pipeline for Brawl Stars player statistics, built with Terraform.
date: 2026-12-26
draft: true
---

## The problem

I wanted to learn Terraform and serverless AWS on a real data source. BrawlStats collects player statistics from the Brawl Stars API and shows them in a leaderboard.

## Architecture

1. EventBridge starts a Lambda function every hour, from 08:00 to 23:00 UTC.
2. That function reads the active players from DynamoDB and sends one SQS message per player.
3. A second Lambda function reads the queue, calls the Brawl Stars API and stores the statistics in DynamoDB.
4. API Gateway and two more Lambda functions serve the data to a React frontend.

## Choices

- **A queue between the two steps.** SQS separates choosing the players from updating them.
- **Separate Terraform layers.** Bootstrap, data and API each keep their own state. The API layer reads the data layer's outputs from remote state.
- **A recorded demo.** The live backend is switched off to avoid AWS costs. The online demo uses recorded responses.

## What I would improve

- Keep a snapshot of each run, to show how players progress over time.
- Make the update function safe to retry.
- Add a dead-letter queue, so failed messages are not lost.
