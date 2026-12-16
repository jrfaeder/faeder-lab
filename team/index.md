---
title: Team
nav:
  order: 3
  tooltip: Lab members and alumni
---

# Team

<div class="quick-links">
  <a href="#join-the-lab">Join the lab</a>
  <a href="#alumni">Alumni</a>
</div>

{% assign roles = "principal-investigator,postdoc,phd,masters,undergrad" | split: "," %}
{% assign titles = "Principal investigator,Postdoctoral fellows,Graduate students,Master's students,Undergraduates" | split: "," %}
<div class="directory">
{% for role in roles %}
  {% assign members = site.members | where: "role", role %}
  {% if members.size > 0 %}
    {% assign title = titles[forloop.index0] %}
    <div class="member-group member-{{ role }}">
      <h2 id="{{ title | slugify }}">{{ title }}</h2>
      <div class="member-list">
        {% for person in members %}
          {% include portrait.html lookup=person.slug %}
        {% endfor %}
      </div>
    </div>
  {% endif %}
{% endfor %}
</div>

{% include section.html %}

## Join the lab

We welcome inquiries from prospective postdocs, graduate students, and undergraduates with backgrounds in biology, physics, chemistry, mathematics, computer science, or engineering who want to work on quantitative models of living systems.

- **Graduate students:** rotate through the [Joint CMU–Pitt PhD Program in Computational Biology](https://www.compbio.cmu.edu/) or other Pitt graduate programs.
- **Postdocs and undergraduates:** email Dr. Faeder with a CV and a short description of your interests.

{%
  include button.html
  type="email"
  text="faeder@pitt.edu"
  link="faeder@pitt.edu"
%}

{% include section.html %}

## Alumni

{% assign alumni_groups = "postdoc|Postdoctoral researchers,phd|PhD students,masters|Master's students,undergrad|Undergraduate students,highschool|High school students,staff|Research staff" | split: "," %}
{% for group in alumni_groups %}
{% assign parts = group | split: "|" %}
{% assign people = site.data.alumni | where: "category", parts[0] %}
{% if people.size > 0 %}

### {{ parts[1] }}

<div class="alumni-list">
{% for a in people %}
<div class="alumni-item">
  <strong>{{ a.name }}</strong>{% if a.orcid %} <a href="https://orcid.org/{{ a.orcid }}" aria-label="ORCID">{% include icon.html icon="fa-brands fa-orcid" %}</a>{% endif %}
  {% if a.dates or a.role %}<br><span class="alumni-role">{{ a.dates }}{% if a.dates and a.role %} &middot; {% endif %}{{ a.role }}</span>{% endif %}
  {% if a.now %}<br><span class="alumni-now">Now: {{ a.now }}</span>{% endif %}
</div>
{% endfor %}
</div>
{% endif %}
{% endfor %}
