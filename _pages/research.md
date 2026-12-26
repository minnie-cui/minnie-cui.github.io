---
layout: page
permalink: /research/
title: Research
description: Household finance and industrial organization
nav: true
nav_order: 1
---

<!-- The papers themselves are in _data/papers.yml -->

<h2>Working papers</h2>

{% for paper in site.data.papers.working_papers %}
{% include paper.liquid paper=paper %}
{% endfor %}

<h2>Data</h2>

<article class="paper">
  <h3 class="paper-title"><a href="https://github.com/minnzc/Canada_Daily_Climate">Canadian Daily Climate</a></h3>
  <p class="paper-meta">2021–2022 &middot; Daily temperature, precipitation, and wind by census division and subdivision.</p>
</article>

<article class="paper">
  <h3 class="paper-title"><a href="https://mhcui.shinyapps.io/Canada_COVID/">Canada COVID-19 Dashboard</a></h3>
  <p class="paper-meta">2020–2022 &middot; Cases, vaccinations, government response, and economic impact. The data end in August 2022.</p>
</article>
