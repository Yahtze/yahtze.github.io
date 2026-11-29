---
title: Experience
order: 3
---

My path into AI started at SRM Institute in Chennai, where I built a foundation in machine learning and time-series forecasting, published a paper on explainable LSTM models for solar power, and won the Department Silver Medal at Research Day 2025. That work sparked a lasting interest in interpretability and trustworthy AI. I'm now pursuing my M.S. in Computer Science at NYU Tandon (GPA 3.95/4.0), where I've worked across research and engineering: auditing vision-language models with explainability tools at NYU's Center for Urban Science and Progress, building multimodal embedding infrastructure at NYU's AI Center of Excellence, and, earlier, rebuilding a multi-agent LangGraph platform at NYU Stern.

## New York University, Center for Urban Science and Progress

**Brooklyn, NY**

### TREx Research Fellow

*June 2026 – Present*

- Created a comparative evaluation pipeline for a fine-tuned RemoteCLIP model (RoofNet), using Transformer Explainability, GroundingDINO, and SAM to perform model attention analysis on the hold-out set of 625 satellite images.
- Designed preprocessing pipelines for external remote sensing datasets, including class remapping and crop generation, to benchmark frozen-weight transfer learning performance of the RoofNet model.
- Migrated the GeoFlood Studio platform from Cesium Ion to a self-hosted TiTiler/Nginx/GDAL architecture on NYU on-prem infrastructure, cutting cloud dependencies and increasing storage capacity 10x.
- Added Nginx reverse-proxy caching for geospatial tiles so repeated requests skip TiTiler entirely, reducing redundant processing and backend load by 80%.
- Built a k6 load-testing harness for GeoFlood Studio's Nginx-to-TiTiler tile serving that replays concurrent viewer sessions (pan and zoom, inspector clicks, scenario and layer switches) using request shapes measured from browser captures, never repeating a URL so only server behavior is measured, with an HTML report and a server resource sampler.
- Ran 10 to 100 concurrent-viewer tests on the live server (about 47K requests at 100 viewers) with zero failures in the measured windows, showing cache hits holding near 20 ms while cache misses and TiTiler CPU (about 3.3 of 4 cores) pushed p95 latency from 582 ms to 1.16 s.
- Ported the coastal flood and damage simulators for the lower Manhattan adaptation study from NumPy to batched float32 PyTorch, running 9x to 44x faster (flood) and 12x to 76x faster (damage) on an Apple GPU at 32 to 4,000 storms per call.
  <!-- HIDDEN: - Validated the float32 path against the original float64 models: 3.7e-6 m maximum flood-height error and zero damage-model decision flips across 384M comparisons, with a float64 PyTorch reference matching to 1e-15. -->
- Cut PPO training time per update from 7.1 s to 0.375 s (about 19x) with batched environments, and sped up PSO plan scoring about 10x at default size (projected from per-plan timings, not a full run).

---

## New York University RIT, AI Center of Excellence

**Brooklyn, NY**

### Full Stack GenAI Developer

*June 2026 – Present*

- Replaced the single hardcoded text embedding model on NYU's Pilot GenAI platform with a provider-abstracted embedding service and admin-selectable model registry, removing the global embedding function from the retrieval, chat, and worker paths so credentials stay scoped per model.
- Built native multimodal retrieval on Gemini embeddings, embedding images, video, and complex PDF visual content directly instead of storing text descriptions, including ordered visual-block extraction, temporal video retrieval, and enforced video size limits.
- Built a durable RQ reindexing pipeline for embedding model changes: database-resolved workers, idempotent chunk and vector writes, lineage-scoped index activation, progress and retry tracking, a retrieval gate that blocks queries on partial indexes, and automatic config rollback on failure.

---

## New York University, Stern School of Business

**Brooklyn, NY**

### Graduate Assistant Developer

*Mar 2026 – June 2026*

- Architected the migration of the CI Catalyzer platform to a Multi-Agent LangGraph architecture, increasing task completion rates by 35% through autonomous orchestration and fault isolation.
- Integrated LangSmith for full-stack observability and evaluation, identifying bottlenecks to reduce sub-agent task-execution latency by 22% improving user experience across complex tasks.
- Designed a high-concurrency, tiered rate-limiting infrastructure using AWS API Gateway and Lambda, leveraging Amazon DAX clusters to achieve sub-millisecond lookup times (≤10ms) with DynamoDB fallback.

---

## SRM Institute of Science and Technology

**Chennai, India**

### Undergraduate Researcher

*Aug 2024 – May 2025* | [PV-Forecast-LSTM-Genetic-Algorithm-XAI](https://github.com/Yahtze/PV-Forecast-LSTM-Genetic-Algorithm-XAI) · [Photovoltaic-Cell-Power-Forecasting-Using-LSTM-With-XAI-Integration](https://github.com/Yahtze/Photovoltaic-Cell-Power-Forecasting-Using-LSTM-With-XAI-Integration) · [[projects/solar-lstm-xai|Project Page]]

- Researched PyTorch-based LSTM networks for time-series forecasting in solar power, and integrated eXplainable AI (XAI) achieving a 40% reduction in training time by guiding downstream feature selection.
- Optimized model architectures and engineered domain-specific features using polynomial feature augmentation, achieving a 10% RMSE reduction over traditional statistical and regression baselines.
- Developed a Genetic Algorithm script for automated hyperparameter optimization, reducing RMSE by an additional 4% while minimizing manual tuning effort.
- Awarded the Department Silver Medal at SRM Research Day 2025.

---

## Education

### New York University, Tandon School of Engineering

**New York, NY** | *Sep 2025 – May 2027*

M.S. in Computer Science, GPA 3.95/4.0

### SRM Institute of Science and Technology

**Chennai, India** | *Sep 2021 – May 2025*

B.Tech. in Computer Science and Engineering, GPA 9.49/10.0

---

## Publications

Yathin Reddy D., Seshank M., Saranya P. *Photovoltaic Cell Power Forecasting Using LSTM with XAI Integration.* Springer LNNS, 2024. [doi:10.1007/978-981-96-7514-2_22](https://doi.org/10.1007/978-981-96-7514-2_22)
