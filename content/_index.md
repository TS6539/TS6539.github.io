---
layout: finished
finished: home
# Leave the homepage title empty to use the site title
title: 'AI in Language Education'
summary: ''
date: 2026-11-18
type: landing

sections:
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: me
      text: ''
      # Show a call-to-action button under your biography? (optional)
      button:
        text: Download CV
        url: uploads/resume.pdf
      headings:
        about: ''
        education: ''
        interests: ''
    design:
      # Name heading sizing to accommodate long or short names
      name:
        size: lg # Options: xs, sm, md, lg (default), xl

      # Avatar customization
      avatar:
        size: medium # Options: small (150px), medium (200px, default), large (320px), xl (400px), xxl (500px)
        shape: rounded # Options: circle (default), square, rounded
  - block: markdown
    content:
      title: 'Research'
      subtitle: ''
      text: |-
        My work follows the same five lines used to group the publication list:

        **Generative AI in Education and Writing.** How generative AI changes the way students write, read, and learn in a second language, and how universities should respond, from classroom practice to institutional guidelines. A 2025 study in *Technology in Language Teaching & Learning* examined how university students used GenAI to prepare for the College English Test.

        **Quantitative Ethnography and Learning Analytics.** Using epistemic network analysis (ENA) to trace learning and identity patterns in process data, including how learners interact with AI tools and what separates productive use from shortcut use. The ICQE chapter (Springer CCIS, 2027) uses ENA to map patterns of generative AI use during source-based writing.

        **Evidence Synthesis and Systematic Reviews.** Systematic reviews that map evidence across education and the social sciences, and AI-supported tools that make synthesis faster, including work on an NIH-funded project at Hyperthesis LLC, and CALIBRA-Q on calibrating GenAI in qualitative coding.

        **Games, Technology, and Learning.** Earlier work on games, simulation, and virtual worlds as designed learning environments, and what learners keep of their own judgment inside them.

        **Other Collaborations.** Collaborative studies with colleagues in leadership, gender, and public health, where I contribute methods and analysis.
    design:
      columns: '1'
  - block: markdown
    content:
      title: 'Speaking & collaboration'
      subtitle: ''
      text: |-
        I give talks and workshops on generative AI in language education, AI guidelines for universities, and quantitative ethnography, and I am glad to join research teams as an ENA or evidence synthesis partner.
    design:
      columns: '1'
  - block: markdown
    content:
      title: 'Teaching'
      subtitle: ''
      text: |-
        At Hiroshima University I run *Writing English with AI, On Your Own Terms*, a 10-session non-credit training course (Kenshu Program) open to university students, faculty and staff, in which participants learn to write with AI. I also develop curricula with subject instructors for the online Communication Basics and Communication Exercises courses, observe faculty classes, and organize faculty development sessions on the digitalization of English education and AI literacy.
    design:
      columns: '1'
  - block: collection
    id: papers
    content:
      title: Featured Publications
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 2
  - block: collection
    content:
      title: Recent Publications
      text: ''
      filters:
        folders:
          - publications
        exclude_featured: false
    design:
      view: citation
  - block: markdown
    content:
      title: 'Research impact'
      subtitle: ''
      text: |-
        [See the Impact page](/impact/) for where the work is cited and how citations have grown over time.
    design:
      columns: '1'
  - block: collection
    id: news
    content:
      title: Recent News
      subtitle: ''
      text: ''
      # Page type to display. E.g. post, talk, publication...
      page_type: blog
      # Choose how many pages you would like to display (0 = all pages)
      count: 10
      # Filter on criteria
      filters:
        author: ''
        category: ''
        tag: ''
        exclude_featured: false
        exclude_future: false
        exclude_past: false
        publication_type: ''
      # Choose how many pages you would like to offset by
      offset: 0
      # Page order: descending (desc) or ascending (asc) date.
      order: desc
    design:
      # Choose a layout view
      view: card
      # Reduce spacing
      spacing:
        padding: [0, 0, 0, 0]
  - block: markdown
    content:
      title: 'Contact'
      subtitle: ''
      text: |-
        For invitations to speak and research collaborations, please email me at [tianshihao@hiroshima-u.ac.jp](mailto:tianshihao@hiroshima-u.ac.jp). For anything else, [haots2308@gmail.com](mailto:haots2308@gmail.com) reaches me too. I am especially glad to hear from colleagues working on generative AI in language education, quantitative ethnography, or AI-supported evidence synthesis.
    design:
      columns: '1'
---
