---
layout: page
permalink: /research/
title: research
description: Household finance and industrial organization
nav: true
nav_order: 1
---

<!-- The papers themselves are in _data/papers.yml -->

<h2>working papers</h2>

{% for paper in site.data.papers.working_papers %}
{% include paper.liquid paper=paper %}
{% endfor %}

<h2 class="research-section">data</h2>

<ul class="paper-list">
  <li>
    <a href="https://github.com/minnzc/Canada_Daily_Climate"><b>Canadian Daily Climate</b></a> (2021–2022). Daily temperature, precipitation, and wind by census division and subdivision.
  </li>
  <li>
    <a href="https://mhcui.shinyapps.io/Canada_COVID/"><b>Canada COVID-19 Dashboard</b></a> (2020–2022). Cases, vaccinations, government response, and economic impact. The data end in August 2022.
  </li>
</ul>
