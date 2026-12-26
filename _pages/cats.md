---
layout: page
title: Cats
meta_description: Photos of Minnie Cui’s cats.
permalink: /cats/
nav: true
nav_order: 3

photos: # files in assets/img/cats, in the order they appear
  - { file: ruth-and-alan.jpg, width: 1600, height: 1060, alt: Alan washing Ruth's cheek }
  - { file: four-cats.mp4, width: 720, height: 1280, alt: Four cats sunbathing on a patio }
  - { file: alan-barry.jpg, width: 1200, height: 1600, alt: Barry and Alan sharing a red cushion }
  - { file: alan.jpg, width: 1200, height: 1600, alt: Alan sitting in a tree }
  - { file: ruth-vivi.jpg, width: 1200, height: 1600, alt: Ruth and Vivi side by side on a chair }
  - { file: alan-ruth.jpg, width: 1600, height: 1200, alt: "Alan and Ruth asleep, curled up together" }
  - { file: greek-tragedy.jpg, width: 1600, height: 1200, alt: Bella lying on a sofa with both front paws in the air as another cat looks on }
  - { file: bella.jpg, width: 1200, height: 1600, alt: Bella curled up on a bed }
  - { file: ruth-bella.jpg, width: 1200, height: 1600, alt: Ruth on top of a cat tree and Bella stretching out below }

# Behind an enlarged photo the page and the menu disappear. These rules sit here because publishing
# drops them from the style files.
_styles: >
  .medium-zoom-overlay { background: var(--global-bg-color) !important; }
  .medium-zoom-overlay, .medium-zoom-image--opened { z-index: 1031; }
---

<div class="collage">
  {% for photo in page.photos %}
    {% assign path = photo.file | split: '.' | first | prepend: '/assets/img/cats/' | relative_url %}
    {% assign shape = photo.width | times: 100.0 | divided_by: photo.height | round: 1 %}
    {% if photo.file contains '.mp4' %}
      <video
        src="{{ path }}.mp4"
        poster="{{ path }}.jpg"
        width="{{ photo.width }}"
        height="{{ photo.height }}"
        style="--shape: {{ shape }}"
        aria-label="{{ photo.alt }}"
        autoplay
        muted
        loop
        playsinline
        controls
      ></video>
    {% else %}
      {% comment %} The page shows the small copy that publishing makes of every photo; a click loads the full one {% endcomment %}
      {% assign copy = '.jpg' %}
      {% if site.imagemagick.enabled and photo.width > photo.height %}
        {% assign copy = '-800.webp' %}
      {% elsif site.imagemagick.enabled %}
        {% assign copy = '-480.webp' %}
      {% endif %}
      <img
        src="{{ path }}{{ copy }}"
        width="{{ photo.width }}"
        height="{{ photo.height }}"
        style="--shape: {{ shape }}"
        alt="{{ photo.alt }}"
        loading="lazy"
        data-zoomable
        data-zoom-src="{{ path }}.jpg"
      >
    {% endif %}
  {% endfor %}
</div>

<script>
  // The video stays still for visitors who ask their device for less motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".collage video").forEach(function (video) {
      video.pause();
    });
  }
</script>
