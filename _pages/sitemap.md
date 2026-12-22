---
layout: archive
title: Sitemap
permalink: /sitemap/
sitemap: false
---

- [Home]({{ '/' | relative_url }})
{% for link in site.data.navigation.main %}- [{{ link.title }}]({{ link.url | relative_url }})
{% endfor %}
## Publications

{% for paper in site.publications reversed %}- [{{ paper.title }}]({{ paper.url | relative_url }})
{% endfor %}

[XML sitemap]({{ '/sitemap.xml' | relative_url }})
