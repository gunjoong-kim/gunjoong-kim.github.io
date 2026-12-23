---
title: "ARIA: Optimizing Vision Foundation Model Inference on Heterogeneous Mobile Processors for Augmented Reality"
collection: publications
category: conferences
selected: 2
conference: MobiSys
figure: aria-fig5.png
figure_alt: ARIA parallel execution across a mobile GPU, NPU and CPU
date: 2025-09-25
venue: "ACM Annual International Conference on Mobile Systems, Applications, and Services (MobiSys)"
pub_type: "Conference"
# https://mobisys25.hotcrp.com/ and https://www.sigmobile.org/mobisys/2025/accepted_papers/
acceptance:
  accepted: 42
  submissions: 233
  award_count: 2
authors: "Chanyoung Jung*, Jeho Lee*, <b>Gunjoong Kim</b>, Jiwon Kim, Seonghoon Park, Hojung Cha (*Co-first authors)"
award: "Best Paper Award"
doi: "https://dl.acm.org/doi/10.1145/3711875.3729161"
scholar_id: "zYLM7Y9cAGgC"
# Abstract from openalex DOI metadata
abstract: >-
  Mobile Augmented Reality (AR) applications demand high-quality, real-time visual prediction,
  including pixel-level depth and semantics, to enable immersive and context-aware user
  experiences. Recently, Vision Foundation Models (VFMs) offer strong generalization capabilities
  on diverse and unseen data, supporting scalable mobile AR experiences. However, deploying VFMs
  on mobile devices is challenging due to computational limitations, particularly in maintaining
  both prediction accuracy and real-time performance. In this paper, we present ARIA, the first
  system that enables on-device inference acceleration of a VFM. ARIA employs the heterogeneity of
  mobile processors through a parallel and selective inference scheme: full-frame prediction is
  periodically offloaded to a processor with high parallelism capability like GPU, while
  low-latency updates on dynamic regions are conducted via a specialized accelerator like NPU.
  Implemented and evaluated using mobile devices, ARIA achieved significant improvements in
  accuracy and deadline success rate on diverse real-world mobile AR scenarios.
project: aria
---
