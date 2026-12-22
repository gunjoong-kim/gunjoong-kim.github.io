---
title: "VFM in Your Hands: Optimizing Real-Time Scene Understanding for Mobile Augmented Reality"
collection: publications
category: Article
permalink: /publication/2026-vfm_in_your_hands-getmobile
date: 2026-01-20
venue: "ACM GetMobile"
pub_type: "Magazine"
invited_highlight: "ARIA (MobiSys 2025)"
authors: "Jeho Lee, Chanyoung Jung, <b>Gunjoong Kim</b>, Jiwon Kim, Seonghoo Park, Hojung Cha"
doi: "https://dl.acm.org/doi/10.1145/3793236.3793246"
scholar_id: "9yKSN-GCB0IC"
# Abstract from crossref DOI metadata
abstract: >-
  Mobile Augmented Reality (AR) applications demand high-quality, real-time visual prediction,
  including pixel-level depth and semantics, to enable immersive and context-aware user
  experiences. Recently, Vision Foundation Models (VFMs) have offered strong generalization
  capabilities on diverse and unseen data, supporting scalable mobile AR experiences. However,
  deploying VFMs on mobile devices is challenging due to computational limitations, particularly
  in maintaining both prediction accuracy and real-time performance. In this article, we present
  ARIA [3], the first system that enables on-device inference acceleration of a VFM. ARIA employs
  the heterogeneity of mobile processors through a parallel and selective inference scheme:
  full-frame prediction is periodically offloaded to a processor with high parallelism capability
  like GPU, while low-latency updates on dynamic regions are conducted via a specialized
  accelerator like NPU. Implemented and evaluated using mobile devices, ARIA achieved significant
  improvements in accuracy and deadline success rate on real-world mobile AR scenarios.
project: aria
---
