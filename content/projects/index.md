---
title: Projects
order: 2
---

A collection of things I've built.

## [[projects/airgap-coder|Airgap Coder]]

**MLX, Hydra, MLflow, Docker, LiveCodeBench** | *Sep 2026 – Present* | [GitHub](https://github.com/Yahtze/airgap-coder)

- Building a fully offline, reproducible harness to test whether sub-1B models on Apple silicon can close the gap on LiveCodeBench through test-time compute instead of more parameters.
- Pinned the evaluator as a digest-identified Docker image, tracked every run in a local MLflow server with an explicit artifact allowlist, and made cutoff-filtered runs fail closed so contamination control is never implied.
- Completed matched Qwen thinking-on/off baselines end to end; multi-sample (pass@k, best-of-n) scaling is the next milestone.

---

## [[projects/grpo-qwen2.5-gsm8k|GRPO Fine-Tuning of Qwen2.5 on GSM8K]]

**PyTorch, TRL, PEFT, bitsandbytes** | *Aug – Oct 2026* | [GitHub](https://github.com/Yahtze/grpo-qwen2.5-gsm8k)

- Evaluated Qwen2.5-1.5B-Instruct on GSM8K and ran GRPO post-training with a numeric-correctness plus answer-format reward.
- Fit RL-style fine-tuning onto a single T4 using LoRA adapters over a 4-bit quantized base model, sampling eight completions per held-out problem.

---

## [[projects/speculative-decoding|Speculative Decoding for Efficient LLM Inference]]

**PyTorch, Hugging Face Transformers, CUDA** | *Jul 2026* | [GitHub](https://github.com/Yahtze/speculative-decoding)

- Built a modular speculative decoding framework for the SmolLM family, implementing the original draft–verify algorithm (small model proposes, large model verifies in a single pass) with an exact accept/reject and residual-resampling rule.
- Supported configurable top-k, top-p, and temperature sampling alongside a greedy baseline, plus a batch benchmark runner reporting acceptance rate, throughput, latency, and model-call counts.
- Validated with a 127-test CPU suite covering greedy equivalence, seeded sampling behavior, top-k rejection residuals, EOS handling, and token budgets.

---

## [[projects/kv-cache-manager|KV Cache Manager]]

**PyTorch, Hugging Face Transformers** | *Jul 2026* | [GitHub](https://github.com/Yahtze/kv-cache-manager)

- Wrote a baseline KV cache manager for autoregressive inference with per-sequence cache allocation, a first-fit memory allocator tracking region ownership, and a request manager recording time to first token and tokens per second.
- Built as a learning project to understand where serving memory and latency go, as groundwork for paged and prefix-shared caching.

---

## [[projects/rag-document-qa|Full-Stack RAG Document QA System]]

**FastAPI, React, Qdrant, Redis, Celery, PostgreSQL** | *Jun 2026* | [GitHub](https://github.com/Yahtze/QA_RAG)

- Engineered a hybrid RAG pipeline using Reciprocal Rank Fusion (RRF) to fuse BM25 and semantic vector search, dynamically filtering candidate documents down to the top-k optimal context chunks for SSE answer streaming.
- Developed an asynchronous distributed ingestion engine using Celery to handle parallel document processing, achieving a throughput of 100+ pages/minute across text extraction, chunking, and 1,536-dim embedding generation.
- Designed a Redis HNSW semantic cache utilizing a two-pass hydration strategy, cutting downstream LLM API costs by serving repetitive queries with a sub-75ms response latency.
- Implemented a stateful multi-turn conversation engine with strict per-session document scoping, ensuring isolated user context windows and zero cross-tenant data leakage during vector retrieval.

---

## [[projects/tool-trace-rag|Tool-Trace RAG]]

**Python, Vector Search, Tool-Calling Agents** | *May 2026* | [GitHub](https://github.com/Yahtze/Tool-Trace-RAG)

- Built a memory layer that records full tool-calling agent traces, indexes them with local embeddings, and retrieves similar past runs to guide later behavior.
- Designed controlled baseline-versus-retrieval experiments and sequential online-memory studies, with offline analysis for learning curves and top-k ablations.

---

## [[projects/recipe-normalization|Automated Recipe Normalization Engine]]

**Triton, Kubernetes, Ansible, MLflow, HF Accelerate** | *May 2026* | [GitHub](https://github.com/Yahtze/recipe-scraper-mlops)

- Fine-tuned T5 (Small/Base/Large) variants on a 150K recipe dataset, achieving a 0.70 ROUGE-L score in correcting text errors generated via a custom synthetic data corruption pipeline.
- Accelerated multi-GPU training by approx. 2x utilizing FP8 precision over BF16 via the Hugging Face Accelerate library, tracking comprehensive metrics and artifacts seamlessly within MLflow.
- Provisioned a 5-node Kubernetes cluster on Chameleon Cloud via Ansible, reducing infrastructure setup time by 90% (to under 12 minutes) through end-to-end configuration playbooks.
- Deployed models to production via Triton Inference Server to guarantee sub-3s inference latency, monitoring cluster health and performance with Prometheus and Grafana.

---

## [[projects/graphrag-ai-tutor|GraphRAG-Based AI Tutor]]

**Nano-GraphRAG, Qdrant, Chainlit, Ollama, Docker** | *Dec 2025* | [GitHub](https://github.com/Yahtze/Erica-AI-Project)

- Implemented an end-to-end Generative AI pipeline for scraping, chunking, and indexing high-volume datasets using as feature embeddings in a Qdrant vector store.
- Built a hybrid RAG pipeline integrating vector similarity search with knowledge graph traversal (Nano-GraphRAG), enabling multi-hop reasoning and increasing answer relevance by 30% over baseline.
- Developed an automated graph construction workflow using Qwen3-32B, reducing manual schema design effort by 80% while processing 255+ documents for downstream retrieval.

---

## [[projects/basketball-analytics|Basketball Video Analytics Pipeline]]

**Python, PyTorch, OpenCV, Roboflow, SAM2** | *Nov 2025*

- Engineered a Computer Vision pipeline processing 100K+ frames, utilizing PyTorch and OpenCV for player and ball detection with Roboflow models.
- Improved pipeline performance by replacing SAM2-based segmentation with ByteTrack tracking, achieving a 27x speedup (for a 20-minute clip) to resolve compute bottlenecks.
- Added a local RAG-based QA system over 10K+ tokens of game commentary using Ollama and Qdrant for context-aware gameplay insights.
