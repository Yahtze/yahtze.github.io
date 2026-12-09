---
title: Activation Harvesting for vLLM
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository README and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/activation-harvesting-vllm) for the most up-to-date information.

**vLLM, PyTorch, Triton, CUDA, Nsight Systems** | *Nov – Dec 2026* | [GitHub](https://github.com/Yahtze/activation-harvesting-vllm)

## Overview

A vLLM plugin for high-throughput activation harvesting: pulling residual-stream hidden states out of a running inference engine at corpus scale, as input for interpretability work such as sparse autoencoder training. The baseline target is 10M FineWeb tokens through a small model, capturing three layers at roughly 25, 50, and 75% depth.

## How It Works

**Baselines.** A naive Hugging Face loop and vLLM's stock `ExampleHiddenStatesConnector` both write bf16 safetensors to disk, with fsync on, so timings include data landing on disk. A parity check confirms the layer-id mapping between HF `hidden_states[k]` and vLLM's auxiliary layer ids.

**Sink Connector.** A `KVConnectorBase_V1` subclass that replaces per-request file writes with one packed gather per step out of vLLM's paged hidden-state cache, followed by an async device-to-host copy into a reusable pinned buffer. Capture can be switched off, discarded on the GPU, or discarded after the copy, which isolates the connector's own cost.

**Fused Quantization.** A Triton kernel reads bf16 straight from the paged cache by slot, takes a per-group maximum, and writes FP8 (E4M3) or INT8 with fp32 scales in one pass, so device-to-host traffic roughly halves.

**Ring Buffer and Sharded Sink.** A small set of pinned slots is allocated once and gives back-pressure when the disk side falls behind. Captured rows go to 64 shards, each token to a random shard and a random position, so every flushed shard is already shuffled. Shards are written with O_DIRECT in parallel flush threads, with a streaming reader that restores batches from them.

**Profiling.** Nsight Systems traces with NVTX ranges on all paths, plus analyzers that attribute GPU idle time to copies, NVTX ranges, and OS write calls, and check that capture copies finish before the next forward step.

## Results

All numbers are Qwen2.5-0.5B on a single RTX 6000 Ada, from single sessions.

- **Throughput:** At 10M tokens, the HF loop ran at 76,649 tokens/s and the stock vLLM connector at 93,317 tokens/s (22% faster).
- **Connector Overhead:** At 2M tokens over 5 repetitions, tokens/s were 112,203 for plain vLLM, 110,952 for a no-op connector, 110,737 for gather-and-discard, and 110,735 for gather plus async device-to-host copy. The worst capture configuration was +0.20% against the no-op connector, inside the 3% gate, and 1.3% below plain vLLM.
- **Capture Cost:** Across the repetitions the connector gathered 10.0M tokens (53.9 GB) in 637 calls, using 0.47 s of CPU time for gather-and-discard and 0.58 s with the copy.
- **Correctness:** The sink connector matched the stock connector bitwise on the same engine, and tracked HF with mean cosine of about 0.9998 to 0.9999.
- **Quantization Kernel:** 86 to 88% of the 960 GB/s peak across six configurations, against 84% for a plain device copy, and 14x (FP8) and 28x (INT8) faster than unfused PyTorch. FP8 cosine was 0.99988 mean and 0.99931 minimum. Per-token INT8 on outlier-heavy data dropped to 0.99873, while group size 128 gave 0.99982, so INT8 now defaults to group scaling.
- **Sharded Sink Overhead:** With disk writes, fsync, and the final drain inside the timed region, the sink added 1.02% over a no-op connector at 10M tokens (3 repetitions), and FP8 shards added 0.35%. At 2M tokens the same configurations added 5.8% and 3.6%, because the end-of-run drain is a fixed cost that amortizes with run length.
- **Back-Pressure:** The disk sustained 3.7 to 4.0 GB/s while capture wrote about 0.58 GB/s, so bandwidth was not the limit. In a matched 2M-token comparison (3 interleaved repetitions), dropping fsync raised throughput by 4.6% and eliminated the ring stalls, and O_DIRECT writes recovered about 71% of that gap (+3.2%).
- **Shard Reads:** A cold-cache pass over 2M tokens of bf16 shards delivered batches at 4.57 GB/s, above the 2 GB/s target.
- **Copy Timing:** In a 262K-token trace, 17 of 18 capture copies finished at least 0.5 ms before the next forward step, with a median slack of 9 ms.
- **GPU Utilization:** Average GPU utilization was 65% for the HF loop and 78% for the stock vLLM connector, with 53.8 GB of activations written in each 10M-token run.
- **Where Time Goes:** In the HF loop, about 18 to 19% of the GPU timeline sat idle, mostly behind synchronous disk writes. In stock vLLM, the post-generate write drain was about 18% of wall clock at 2M tokens.

## Tech Stack

- **Inference:** vLLM, Hugging Face Transformers
- **GPU:** PyTorch, Triton, CUDA, Nsight Systems
- **Tooling:** uv, pytest, ruff, ty
