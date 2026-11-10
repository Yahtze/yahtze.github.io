---
title: Tool-Trace RAG
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository README and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/Tool-Trace-RAG) for the most up-to-date information.

**Python, Vector Search, Tool-Calling Agents** | *May 2026* | [GitHub](https://github.com/Yahtze/Tool-Trace-RAG)

## Overview

A research-oriented project on improving agent tool use through trace-based memory. An OpenAI-compatible tool-calling agent runs in a deterministic customer-support domain, every run is recorded as a full trace, and prior traces are retrieved as memory to guide later runs.

## The Problem

Tool-calling agents often repeat mistakes, such as calling tools in the wrong order or making redundant calls, because nothing carries over between runs. Retrieval over past experience is a cheap way to improve behavior without fine-tuning, but it needs a controlled setup to tell whether it actually helps.

## How It Works

**Deterministic Domain.** Customer-support tools (order lookup, returns, and similar) run against fixed data and fixed eval tasks, so differences between runs come from the agent rather than the environment.

**Trace Memory.** Each run's full trace is persisted, embedded locally, and indexed in a vector store. At run time the agent retrieves the most relevant prior traces (optionally only successful ones) and injects them as memory.

**Online Memory Lifecycle.** In online mode the loop is retrieve, run, persist, upsert, so the corpus grows as the agent works. The retrieval-only arm leaves the corpus untouched for clean comparisons.

**Experiments and Analysis.** A harness measures task success and tool-use efficiency in paired baseline-versus-retrieval experiments and sequential online-memory studies. An offline analysis layer produces learning curves, top-k ablations, and plots from saved artifacts without further LLM calls.

## Tech Stack

- **Agents:** OpenAI-compatible tool calling
- **Retrieval:** Local embeddings, vector store
- **Evaluation:** Paired experiments, learning curves, ablations
- **Language:** Python (uv, pytest)
