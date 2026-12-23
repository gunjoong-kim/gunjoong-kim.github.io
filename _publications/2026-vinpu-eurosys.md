---
title: "viNPU: Optimizing Vision Transformer Inference on Mobile NPUs"
collection: publications
category: conferences
conference: EuroSys
selected: 3
# Figure source: https://lovelyzzkei.github.io/assets/img/publication_preview/eurosys26_vinpu.png
figure: vinpu.png
figure_alt: viNPU dataflow optimization and mixed-precision assignment pipeline
date: 2026-04-26
venue: "European Conference on Computer Systems (EuroSys)"
pub_type: "Conference"
# https://eurosys26-spring.hotcrp.com/ (79/404) and https://eurosys26-fall.hotcrp.com/ (59/319)
acceptance:
  rounds:
    - { name: Spring, accepted: 79, submissions: 404 }
    - { name: Fall, accepted: 59, submissions: 319, this_paper: true }
authors: "Jeho Lee, <b>Gunjoong Kim</b>, Chanyoung Jung, Jaehee Kim, Seonghoon Park, Hojung Cha"
doi: "https://dl.acm.org/doi/10.1145/3767295.3803619"
scholar_id: "UeHWp8X0CEIC"
# Abstract from openalex DOI metadata
abstract: >-
  Vision Transformers (ViTs) have emerged as the dominant architecture for visual understanding,
  powering Vision Foundation Models (VFMs) that excel in zero-shot prediction across diverse
  environments in spatial computing applications. These applications demand efficient, on-device
  execution to meet stringent latency requirements, yet deploying large VFMs on mobile Neural
  Processing Units (NPUs) presents two critical bottlenecks: performance imbalance between the
  NPU's heterogeneous compute units, and severe DRAM access overhead in scaled Transformers due to
  limited on-chip memory. To address these challenges, we propose viNPU, an inference optimization
  framework that enables efficient execution of VFMs on mobile NPUs. viNPU incorporates (1)
  sensitivity-guided mixed-precision quantization that effectively balances accuracy and latency;
  (2) dataflow optimization to maximize on-chip data locality and hardware utilization; and (3) a
  profiling-based offline stage to ensure real-time performance on mobile NPUs with minimal
  accuracy drop. Our evaluation on representative VFMs (e.g., Depth Anything V2, Segment Anything)
  across commercial mobile devices equipped with Qualcomm Hexagon NPUs demonstrates that viNPU
  achieves an average 11.5× speedup and up to 44.9× energy savings over baselines, while incurring
  negligible accuracy degradation compared to floating-point executions.
project: vinpu
---
