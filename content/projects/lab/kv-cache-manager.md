---
title: KV Cache Manager
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository source code and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/kv-cache-manager) for the most up-to-date information.

**PyTorch, Hugging Face Transformers** | *Jul 2026* | [GitHub](https://github.com/Yahtze/kv-cache-manager)

## Overview

A small, deliberately naive KV cache manager for autoregressive LLM inference, written to learn how serving systems like vLLM handle memory. It models the pieces of a serving stack separately: per-sequence caches, a memory allocator, request lifecycle tracking, and statistics.

## How It Works

**KV Cache Manager.** Allocates and frees a per-sequence cache from a prefill forward pass (`use_cache=True`), keeping Hugging Face `past_key_values` per sequence. This first version has no sharing, eviction, or prefix matching, which makes it a clean baseline to improve on.

**Allocation Manager.** Tracks contiguous memory regions, free space, and which request owns what using first-fit allocation. It handles bookkeeping only, while actual tensor memory stays in PyTorch.

**Request Manager.** Tracks request state (pending, running, completed, failed) and per-request statistics such as prompt and generated tokens, time to first token, and tokens per second, coordinating with the cache manager.

## Scope

This is a learning project built around a greedy decoding baseline, not a production serving engine. It pairs naturally with my [[projects/lab/speculative-decoding|speculative decoding]] work as a way to understand where inference latency and memory actually go.

## Tech Stack

- **ML:** PyTorch, Hugging Face Transformers
- **Language:** Python
