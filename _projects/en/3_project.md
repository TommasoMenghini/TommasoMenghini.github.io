---
ref: project-3
lang: en
layout: page
title: Bayesian Clustering
description: "SALSO and Greedy Search: a comparison of two algorithms for Bayesian clustering based on a decision-theoretic approach"
permalink: /en/projects/3_project/
img: assets/img/gg_world.png
importance: 3
related_publications:
  - wade2018
---

This project was developed together with my friend and fellow student Tommaso Pozzi.

<div class="row mt-3 mb-5">
  <div class="col-md-6">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">📄 Report</h5>
        <p class="card-text">Full report in PDF (in Italian).</p>
        <a href="/assets/pdf/Progetto_Manhattan_5 (3).pdf" class="btn btn-primary" target="_blank">
          Download PDF
        </a>
      </div>
    </div>
  </div>

  <div class="col-md-6">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">🖥️ Slides</h5>
        <p class="card-text">Presentation slides in PDF (in Italian).</p>
        <a href="/assets/pdf/Slide_Progetto_Manhattan (2).pdf" class="btn btn-outline-primary" target="_blank">
          Download PDF
        </a>
      </div>
    </div>
  </div>
</div>


**Clustering** is a branch of statistics and machine learning widely used to identify hidden patterns in complex data that are difficult to detect with the naked eye.
The most classical clustering algorithms, such as **k-means** or hierarchical methods, are often applied when no prior information on the structure of the data is available. These approaches, however, have some relevant limitations, such as their sensitivity to local minima and the need to specify the number of clusters in advance.

**Mixture models** offer a more flexible alternative, since they assume a probability distribution to describe the structure of the groups in the data. This project studies Bayesian nonparametric clustering methods, following the framework proposed by {% cite wade2018 %}, which makes it possible to incorporate prior information and to model uncertainty explicitly.

Nonparametric mixture models, such as **Dirichlet Process Mixture (DPM) models**, assume a theoretically infinite number of components. This makes them particularly flexible, because the number of clusters can grow with the sample size instead of being fixed in advance. The Bayesian approach also yields a posterior distribution over the space of partitions, which provides a complete representation of the **uncertainty** associated with the clustering.

A central theme of the project is how to summarize the posterior distribution over partitions. Since the output of the model is not a single clustering solution but a set of plausible partitions, a decision criterion is needed to identify a representative one.

To this end, several approaches based on the **posterior similarity matrix** were analyzed, implementing and comparing different loss functions, in particular the **Binder loss** (and its generalized version) and the **Variation of Information (VI) loss**. These functions make it possible to compare different partitions and to select the one that minimizes the posterior expected loss.

The project compares two algorithms for optimizing the partition: **Greedy Search**, a deterministic algorithm based on local improvements, and **SALSO**, a more recent approach designed to be more efficient on large datasets.

A simulation study examines how the two algorithms behave as the sample size and some of the model parameters vary. The results show that, although the two produce solutions of similar clustering quality, **SALSO** is more efficient for large samples, while **Greedy Search** is better suited to smaller datasets or simpler structures.

The project also includes an application to a real dataset, **Country-Data**, which contains socio-economic indicators for different countries.
The goal is to identify groups of nations with similar characteristics without fixing the number of clusters in advance.

The Bayesian model makes it possible to identify interpretable clusters of countries, to highlight ambiguous or borderline observations, and to quantify the uncertainty associated with the clustering solution.

<figure style="text-align: center;">
  <img src="/assets/img/gg_world.png"
       alt="Bayesian clustering of the Country-Data dataset"
       style="max-width: 900px; width: 100%; height: auto;">
  <figcaption>
    Bayesian clustering of the countries in the <em>Country-Data</em> dataset.
  </figcaption>
</figure>

The map shows the resulting clustering, in which **six** distinct groups of countries are identified.

The **green** cluster gathers the most developed nations in socio-economic and health terms, belonging to the so-called "West" in a political and economic sense, regardless of their geographical position. Examples include Japan, South Korea, and Australia.

The **red** cluster includes countries that in 2010 could be associated with the so-called Second World, characterized by highly industrialized economies but by living standards that are not always high. Significant examples are the Russian Federation and Brazil, whose economies rely heavily on the export of raw materials.

The **yellow** cluster is concentrated mainly in Sub-Saharan Africa and the Indian subcontinent, and identifies countries that are less developed economically, politically, and socially.

The **orange** cluster comprises a small number of states in the Arabian Peninsula (including Saudi Arabia, Qatar, and the United Arab Emirates). They share great wealth derived from oil exports, which is however distributed very unequally.

The last two clusters **(purple and blue)** gather countries with more heterogeneous or specific characteristics, such as small, highly financialized states with attractive tax regimes.

Overall, the result shows how Bayesian clustering can capture coherent and interpretable global socio-economic patterns without fixing the number of groups in advance.

The full code and a detailed analysis of the application are available in the [GitHub repository](https://github.com/TommasoMenghini/DPM-Models-for-Bayesian-Clustering/tree/main).
