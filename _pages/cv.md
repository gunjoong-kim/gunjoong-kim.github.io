---
layout: archive
title: "CV"
permalink: /cv/
description: "Gunjoong Kim’s education, research interests, publications, awards, and technical skills."
redirect_from:
  - /resume
---

<div class="cv-contact">
  <div>
    <strong>{{ site.author.name }}</strong>
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a href="{{ '/' | absolute_url }}">{{ site.url | remove: 'https://' }}</a>
  </div>
  <a class="cv-download" href="{{ '/files/cv_gunjoong.pdf' | relative_url }}">Download PDF</a>
</div>

## Education

{% assign lab = 'https://mobed.yonsei.ac.kr/index.php?mid=Homepage' %}
<div class="education">
  <div>
    <div><strong>Ph.D. in Computer Science and Engineering</strong>, Yonsei University</div>
    <span>Sep. 2026 – Present</span>
    <p><a href="{{ lab }}">Mobile Embedded Systems Lab</a> · Supervised by Prof. Hojung Cha</p>
  </div>
  <div>
    <div><strong>M.S. in Computer Science and Engineering</strong>, Yonsei University</div>
    <span>Mar. 2024 – Feb. 2026</span>
    <p><a href="{{ lab }}">Mobile Embedded Systems Lab</a> · GPA 4.27/4.30</p>
  </div>
  <div>
    <div><strong>B.S. in Computer Science</strong>, University of Seoul</div>
    <span>Mar. 2017 – Feb. 2024</span>
    <p>GPA 3.85/4.50 · Major GPA 4.10/4.50</p>
  </div>
</div>

## Research Interests

{{ site.data.interests | join: " · " }}

## Honors and Awards

**Best Paper Award**, ACM MobiSys 2025 · [ARIA]({{ '/publications/#2025-aria-mobisys' | relative_url }})

## Publications

<small>* Co-first authors</small>
<ul class="cv-pub-list">
  {% for post in site.publications reversed %}
    <li class="cv-pub-item">{% include publication.html paper=post compact=true %}</li>
  {% endfor %}
</ul>

## Technical Skills

- **Programming** — C++, C, Java, Python
- **ML frameworks** — PyTorch, ONNX, LiteRT (TensorFlow Lite)
- **GPU and NPU tools** — CUDA, OpenCL, OpenGL, Qualcomm AI Engine Direct (QNN) SDK
- **Platforms** — Android, Linux

## Languages

Korean (native) · English (intermediate)
