---
title: GRPO Fine-Tuning of Qwen2.5 on GSM8K
---

> **Disclaimer:** The content on this page was AI-generated from the GitHub repository README and may not be fully accurate. Please refer to the [source repository](https://github.com/Yahtze/grpo-qwen2.5-gsm8k) for the most up-to-date information.

**PyTorch, TRL, PEFT, bitsandbytes, Hugging Face Transformers** | *Aug – Oct 2026* | [GitHub](https://github.com/Yahtze/grpo-qwen2.5-gsm8k)

## Overview

A pair of notebooks for evaluating and post-training [Qwen2.5-1.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct) on GSM8K grade-school math problems using Group Relative Policy Optimization (GRPO), LoRA adapters, and a 4-bit quantized base model. It was designed to run on a single Colab T4.

## How It Works

**Baseline Evaluation.** The first notebook evaluates the model on the GSM8K test split with greedy decoding and reports numeric-answer accuracy, parse failures, and inference speed.

**GRPO Training.** The second notebook runs a short 16-step GRPO experiment on 64 training examples, then evaluates 64 held-out examples with eight completions sampled per problem. The reward combines numeric correctness with answer formatting.

Fitting RL-style post-training onto a free-tier GPU is the main constraint, which is why the setup relies on 4-bit quantization (bitsandbytes) and low-rank adapters (PEFT) rather than full fine-tuning.

## Scope

This is a small sanity-scale experiment meant to build working intuition for preference-style post-training, not a benchmark result. The baseline and training notebooks use different data and decoding settings, so their scores are not a direct before-and-after comparison.

## Tech Stack

- **Post-Training:** GRPO (TRL), LoRA (PEFT)
- **Quantization:** bitsandbytes (4-bit)
- **Models and Data:** Qwen2.5-1.5B-Instruct, GSM8K
- **Environment:** PyTorch, Hugging Face Transformers, Google Colab (T4)
