---
title: Airgap Coder
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository README and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/airgap-coder) for the most up-to-date information.

**MLX, Hydra, MLflow, Docker, LiveCodeBench** | *Sep 2026 – Present* | [GitHub](https://github.com/Yahtze/airgap-coder)

## Overview

A reproducible harness for asking one question: can a sub-1B model running entirely on a laptop close the gap on LiveCodeBench by spending more test-time compute instead of more parameters? Every token comes from a local MLX checkpoint on Apple silicon, with no hosted API, no network access at benchmark time, and no weights or prompts leaving the machine.

## The Problem

Test-time compute scaling is usually studied with large hosted models. The interesting version for small models can only be answered on hardware people actually own, and only if the result can be re-derived later. That makes reproducibility and provenance as important as the model itself.

## How It Works

**Local Generation.** Hydra configs describe each model (currently Qwen3.5-0.8B and Gemma 4 E2B, 4-bit MLX) separately from the engine. Runs use chat templates, greedy or configured sampling, token and memory caps, and write JSONL telemetry.

**Contamination-Aware Benchmarking.** LiveCodeBench problems are drawn as seeded subsets from a pinned release, evaluated inside a pinned Docker evaluator image identified by digest. Cutoff-filtered full runs fail closed unless the model cutoff dates are configured, and unfiltered runs are explicitly recorded as having no contamination control.

**Provenance and Tracking.** Every benchmark run requires a local MLflow server, and uploads its resolved config, manifest, generations, evaluator output, and telemetry through an explicit allowlist. Chat templates are checked through a two-step review gate before any numbers are trusted.

## Status

The scoring path, offline pipeline, provenance recording, and matched Qwen thinking-on/thinking-off baselines work end to end. The core subject, multi-sample test-time compute scaling (pass@k and best-of-n), is not built yet, so current runs report pass@1 from a single sample and serve as pipeline validation rather than performance claims.

## Tech Stack

- **Inference:** MLX, Qwen3.5-0.8B, Gemma 4 E2B
- **Experiment Management:** Hydra, MLflow
- **Evaluation:** LiveCodeBench, Docker
- **Language:** Python (uv)
