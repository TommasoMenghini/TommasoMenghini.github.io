---
ref: books
lang: en
layout: page
title: library
permalink: /en/books/
nav: true
nav_order: 5
---

**Reading** is one of my passions. Below is the list of the books I have read (updated October 2026), with titles in Italian:

{% assign it_books = site.pages | where: 'permalink', '/books/' | first %}
{% assign parts = it_books.content | split: 'la pagina inglese riprende da qui in poi -->' %}
{{ parts[1] | markdownify }}
