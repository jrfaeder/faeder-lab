---
---

{% assign pi = site.members | where: "role", "principal-investigator" | first %}
{% assign papers = site.data.citations | where: "group", "highlighted" | sort: "date" | reverse %}

<div class="lab-banner">
  <h1>Modeling how cells <span>process information</span></h1>
</div>

<div class="overview">
  <div class="intro">
    <a class="pi-photo" href="{{ pi.url | relative_url }}">
      <img src="{{ pi.image | relative_url }}" alt="{{ pi.name }}" width="168" height="168">
    </a>
    <div>
      <h2><a href="{{ pi.url | relative_url }}">{{ pi.name }}, PhD</a></h2>
      <div class="position">Principal Investigator · Associate Professor</div>
      <p>We build mathematical models to understand how cells sense and respond to signals. We combine rule-based modeling, stochastic simulation, and statistical inference with experiments in immunology, virology, and cell signaling.</p>
      <p>We develop <a href="https://bionetgen.org">BioNetGen</a>, an open-source platform for modeling biochemical systems, and maintain an <a href="https://ruleworld.github.io/bionetgen-book/">open textbook</a> on rule-based modeling.</p>
      <div class="quick-links">
        <a href="{{ '/research/' | relative_url }}">Research areas</a>
        <a href="{{ '/team/' | relative_url }}">Meet the team</a>
        <a href="{{ '/team/' | relative_url }}#join-the-lab">Join the lab</a>
      </div>
    </div>
  </div>
  <div class="updates">
    <div class="section-title">
      <h2>Lab news</h2>
      <a href="{{ '/blog/' | relative_url }}">All news →</a>
    </div>
    {% for post in site.posts limit:3 %}
      <div class="news-item">
        <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%b %-d, %Y" }}</time>
        <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      </div>
    {% endfor %}
  </div>
  <div class="selected-papers">
    <div class="section-title">
      <h2>Selected publications</h2>
      <a href="{{ '/research/' | relative_url }}#all-publications">All publications →</a>
    </div>
    {% for paper in papers %}
      <div class="paper">
        <a href="{{ paper.link }}">{{ paper.title }}</a>
        <div>{{ paper.authors | array_carve: 3 | join: ", " | xml_escape }} · <em>{{ paper.publisher }}</em> ({{ paper.date | date: "%Y" }})</div>
      </div>
    {% endfor %}
  </div>
  <div class="tools">
    <div class="section-title">
      <h2>Software &amp; resources</h2>
      <a href="{{ '/projects/' | relative_url }}">All tools →</a>
    </div>
    {% for project in site.data.projects %}
      {% if project.group == 'featured' %}
        <a class="tool" href="{{ project.link }}">
          <img src="{{ project.image | relative_url }}" alt="" width="66" height="62" loading="lazy">
          <span><strong>{{ project.title }}</strong>{{ project.subtitle }}</span>
        </a>
      {% endif %}
    {% endfor %}
  </div>
</div>
