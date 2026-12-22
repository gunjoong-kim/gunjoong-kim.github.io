---
title: "3DGS on Your Phone: Towards Fully Immersive Mobile Volumetric Video Streaming"
collection: publications
category: Article
permalink: /publication/2026-3dgs_on_your_phone-getmobile
date: 2026-04-23
venue: "ACM GetMobile"
pub_type: "Magazine"
invited_highlight: "Vega (MobiCom 2025)"
authors: "<b>Gunjoong Kim</b>*, Seonghoon Park*, Jeho Lee, Chanyoung Jung, Hyungchol Jun, and Hojung Cha"
doi: "https://dl.acm.org/doi/10.1145/3810919.3810924"
scholar_id: "qjMakFHDy7sC"
# Abstract from crossref DOI metadata
abstract: >-
  Providing fully immersive volumetric videos on mobile devices requires photo-realistic,
  full-scene rendering with smooth playback experiences. Since traditional 3D representations such
  as point clouds struggle with visual quality, 3D Gaussian Splatting (3DGS) [4] has emerged as an
  effective way to represent high-quality 3D scenes. However, existing approaches for 3DGS-based
  video streaming incur significant rendering overhead, making real-time playback challenging.
  This article presents Vega [5], a 3DGS-based system that enables fully immersive volumetric
  video streaming on smartphones. Vega bridges the gap between high-quality 3DGS rendering and the
  constraints of mobile devices—specifically, limited network bandwidth and compute power. The
  core idea is object-level selective computation, which optimizes both data size and rendering
  overhead by prioritizing visually significant objects. To realize this idea, Vega introduces a
  mobile-friendly encoding scheme on the server, in which key frames store full scene data while
  residual frames encode only dynamic object information to reduce redundancy. On the client side,
  Vega employs a view-adaptive rendering pipeline that selectively renders visually important
  objects to meet strict real-time deadlines while effectively utilizing the smartphone's CPU,
  GPU, and NPU.
project: vega
---
