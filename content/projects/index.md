---
title: Projects
order: 2
---

A collection of things I've built.

## [[projects/activation-harvesting-vllm|Activation Harvesting for vLLM]]

**vLLM, PyTorch, Triton, CUDA, Nsight Systems** | *Nov – Dec 2026* | [GitHub](https://github.com/Yahtze/activation-harvesting-vllm)

- Built a vLLM sink connector that captures hidden states with one packed gather per step from the paged cache, adding at most 0.20% overhead over a no-op connector at 2M tokens (5 repetitions, Qwen2.5-0.5B on an RTX 6000 Ada) and matching the stock connector bitwise.
- Benchmarked 10M-token activation capture, where the stock vLLM connector ran 22% faster than a naive Hugging Face loop (93,317 vs 76,649 tokens/s), and used Nsight Systems traces to attribute the idle GPU time to synchronous disk writes and the post-generate write drain.
- Wrote a fused Triton gather-and-quantize kernel for FP8 and INT8 that reaches 86 to 88% of peak memory bandwidth and runs 14x (FP8) and 28x (INT8) faster than unfused PyTorch, with FP8 cosine similarity of 0.9999 on outlier-heavy data; switched INT8 to group scaling after per-token scaling fell to 0.9987.
- Built a pinned ring buffer feeding a shuffling sharded disk sink, then traced its back-pressure to fsync rather than disk bandwidth (the disk sustained 3.7 to 4.0 GB/s against 0.58 GB/s of capture). O_DIRECT writes recovered about 71% of the fsync gap, and at 10M tokens the sink added 1.02% overhead over a no-op connector (0.35% for FP8 shards) with writes included.

---

## [[projects/rag-document-qa|Full-Stack RAG Document QA System]]

**FastAPI, React, Qdrant, Redis, Celery, PostgreSQL** | *Jun 2026* | [GitHub](https://github.com/Yahtze/QA_RAG)

- Engineered a hybrid RAG pipeline using Reciprocal Rank Fusion (RRF) to fuse BM25 and semantic vector search, dynamically filtering candidate documents down to the top-k optimal context chunks for SSE answer streaming.
- Developed an asynchronous distributed ingestion engine using Celery to handle parallel document processing, achieving a throughput of 100+ pages/minute across text extraction, chunking, and 1,536-dim embedding generation.
- Designed a Redis HNSW semantic cache utilizing a two-pass hydration strategy, cutting downstream LLM API costs by serving repetitive queries with a sub-75ms response latency.
- Implemented a stateful multi-turn conversation engine with strict per-session document scoping, ensuring isolated user context windows and zero cross-tenant data leakage during vector retrieval.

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
