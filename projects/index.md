---
title: Software
nav:
  order: 2
  tooltip: Software, teaching materials, and resources
---

# Software

Our software is free to download and most of it is open source. The ezgillespz license permits free academic use.
Most of our repositories live in the [RuleWorld](https://github.com/RuleWorld) organization on GitHub.
Questions and bug reports are welcome on the individual repositories.

{% include search-box.html placeholder="Search software and teaching materials" %}

{% include tags.html tags="software, teaching" %}

{% include search-info.html %}

{% include section.html %}

## Featured

<div class="project-list">
{% include list.html component="card" data="projects" filter="group == 'featured'" %}
</div>

{% include section.html %}

## More tools

<div class="project-list">
{% include list.html component="card" data="projects" filter="!group" style="small" %}
</div>
