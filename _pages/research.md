---
layout: page
permalink: /research/
title: Research
description: Household finance · Industrial organization
meta_description: Working papers and data by Minnie Cui, University of Wisconsin–Madison, on consumer credit, online sports betting, and formula instruments.
nav: true
nav_order: 1
---

<!-- The papers themselves are in _data/papers.yml -->

<h2>Working papers</h2>

{% for paper in site.data.papers.working_papers %}
{% include paper.liquid paper=paper %}
{% endfor %}

<h2>Data</h2>

<ul class="paper-list">
  <li>
    <a href="https://github.com/minnzc/Canada_Daily_Climate"><b>Canadian Daily Climate</b></a> (2018–2022). Daily temperature, precipitation, and wind by census division and subdivision.
  </li>
  <li>
    <a href="https://mhcui.shinyapps.io/Canada_COVID/"><b>Canada COVID-19 Dashboard</b></a> (2020–2022). Cases, vaccinations, government response, and economic impact. The data end in August 2022.
  </li>
</ul>

<script>
  // A link that leads to one paper, such as those on the CV page, opens its abstract
  function openLinkedPaper() {
    var paper = document.getElementById(location.hash.slice(1));
    var abstract = paper && paper.querySelector(".paper-details");
    if (abstract) {
      abstract.open = true;
      paper.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", openLinkedPaper);
  openLinkedPaper();
</script>
