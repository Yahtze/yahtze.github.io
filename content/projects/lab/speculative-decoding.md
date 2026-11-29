---
title: Speculative Decoding for Efficient LLM Inference
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository README and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/speculative-decoding) for the most up-to-date information.

**PyTorch, Hugging Face Transformers, CUDA** | *Jul 2026* | [GitHub](https://github.com/Yahtze/speculative-decoding)

## Overview

A modular PyTorch implementation of [speculative decoding](https://arxiv.org/abs/2211.17192), a technique for accelerating autoregressive inference by letting a small draft model propose tokens that a larger target model verifies in parallel. The framework targets the SmolLM family and is built to make the algorithm easy to inspect, test, and benchmark.

## The Problem

Autoregressive decoding generates one token per forward pass, so latency is bound by sequential model calls rather than raw compute. Speculative decoding attacks that bottleneck, but its benefit depends on the models, the acceptance rate, and the implementation, which makes careful measurement more important than assuming a speedup.

## How It Works

Each round has three steps:

**Draft.** A small, fast model proposes K tokens using top-k sampling.

**Verify.** The target model scores all K proposals in a single forward pass.

**Accept or Reject.** Each token is accepted with probability `min(1, p(x)/q(x))`, where `p` and `q` are the target and draft probabilities. On rejection, the token is resampled from the normalized residual `max(0, p(x) - q(x))`, which preserves the target sampling distribution when the tokenizers are compatible. If every draft token is accepted, the target contributes one bonus token.

Alongside the speculative decoder, the project includes a greedy baseline, configurable top-k, top-p, and temperature sampling, and a dataset-independent batch runner that reports acceptance rate, throughput, latency, and model-call counts, with JSON and CSV export.

## Validation

The suite of 127 CPU tests covers greedy equivalence against causal tables and pretrained Hugging Face models, seeded sampling laws, top-k rejection residuals, token limits, EOS handling, tokenization, input safeguards, and model-call counters. These results apply to the tested settings and are not a claim of speedup for every model, device, or input.

## Tech Stack

- **ML:** PyTorch, Hugging Face Transformers, SmolLM
- **Acceleration:** CUDA
- **Tooling:** uv
