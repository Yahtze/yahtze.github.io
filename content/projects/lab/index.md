---
title: Lab
---

Exploratory and in-progress work, mostly built out of curiosity or to learn how things work. Highlights are on the [[projects]] page.

## [[projects/lab/airgap-coder|Airgap Coder]]

**MLX, Hydra, MLflow, Docker, LiveCodeBench** | *Sep 2026 – Present* | [GitHub](https://github.com/Yahtze/airgap-coder)

- Building a fully offline, reproducible harness to test whether sub-1B models on Apple silicon can close the gap on LiveCodeBench through test-time compute instead of more parameters.
- Pinned the evaluator as a digest-identified Docker image, tracked every run in a local MLflow server with an explicit artifact allowlist, and made cutoff-filtered runs fail closed so contamination control is never implied.
- Completed matched Qwen thinking-on/off baselines end to end; multi-sample (pass@k, best-of-n) scaling is the next milestone.

---

## [[projects/lab/grpo-qwen2.5-gsm8k|GRPO Fine-Tuning of Qwen2.5 on GSM8K]]

**PyTorch, TRL, PEFT, bitsandbytes** | *Aug – Oct 2026* | [GitHub](https://github.com/Yahtze/grpo-qwen2.5-gsm8k)

- Evaluated Qwen2.5-1.5B-Instruct on GSM8K and ran GRPO post-training with a numeric-correctness plus answer-format reward.
- Fit RL-style fine-tuning onto a single T4 using LoRA adapters over a 4-bit quantized base model, sampling eight completions per held-out problem.

---

## [[projects/lab/speculative-decoding|Speculative Decoding for Efficient LLM Inference]]

**PyTorch, Hugging Face Transformers, CUDA** | *Jul 2026* | [GitHub](https://github.com/Yahtze/speculative-decoding)

- Built a modular speculative decoding framework for the SmolLM family, implementing the original draft–verify algorithm (small model proposes, large model verifies in a single pass) with an exact accept/reject and residual-resampling rule.
- Supported configurable top-k, top-p, and temperature sampling alongside a greedy baseline, plus a batch benchmark runner reporting acceptance rate, throughput, latency, and model-call counts.
- Validated with a 127-test CPU suite covering greedy equivalence, seeded sampling behavior, top-k rejection residuals, EOS handling, and token budgets.

---

## [[projects/lab/kv-cache-manager|KV Cache Manager]]

**PyTorch, Hugging Face Transformers** | *Jul 2026* | [GitHub](https://github.com/Yahtze/kv-cache-manager)

- Wrote a baseline KV cache manager for autoregressive inference with per-sequence cache allocation, a first-fit memory allocator tracking region ownership, and a request manager recording time to first token and tokens per second.
- Built as a learning project to understand where serving memory and latency go, as groundwork for paged and prefix-shared caching.

---

## [[projects/lab/tool-trace-rag|Tool-Trace RAG]]

**Python, Vector Search, Tool-Calling Agents** | *May 2026* | [GitHub](https://github.com/Yahtze/Tool-Trace-RAG)

- Built a memory layer that records full tool-calling agent traces, indexes them with local embeddings, and retrieves similar past runs to guide later behavior.
- Designed controlled baseline-versus-retrieval experiments and sequential online-memory studies, with offline analysis for learning curves and top-k ablations.
