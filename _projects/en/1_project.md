---
ref: project-1
lang: en
layout: page
title: The Reliability of Election Polls
description: A study on the statistical reliability of polling organizations and their systematic biases
permalink: /en/projects/1_project/
img: assets/img/IMG_6581.JPG
importance: 1
related_publications:
  - gelman2021failure
  - shirani2018disentangling
---

<div class="row mt-3 mb-5">
  <div class="col-md-6">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">📄 Thesis</h5>
        <p class="card-text">Full master's thesis in PDF (in English).</p>
        <a href="/assets/pdf/Thesis_Election_Polls_EN.pdf" class="btn btn-primary" target="_blank">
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
        <a href="/assets/pdf/Slide_Tesi_Magistrale_Versione_Completa.pdf" class="btn btn-outline-primary" target="_blank">
          Download PDF
        </a>
      </div>
    </div>
  </div>
</div>


Election polls are the most efficient tool for measuring the opinions of an entire population. It is well known in the literature, however, that pre-election polls are affected by a range of sampling and nonsampling errors, commonly referred to as **total survey error**.

This study analyzes 1,676 election polls conducted in Italy between 2018 and 2024. For each poll, the main structural information is available, together with the estimated vote intentions for a set of political parties. The analysis is limited to the major political forces that were consistently present over the period considered, and to the polling organizations with a sufficient number of pre-election polls for all the elections analyzed.

The study had two objectives: to understand whether vote intentions estimated from pre-election polls are affected by **systematic biases**, and to assess whether there are structural differences in **reliability** among the main polling organizations operating in Italy. To this end, the discrepancy between the predictions derived from the polls and the actual election results played a central role in defining the response variable, which had to allow a consistent comparison between parties with very different levels of support.

The **relative error** was therefore introduced as a measure of a pollster's reliability. It was computed in two alternative ways. The first uses the **last available poll** of each pollster. The second relies on an **interpolated estimate** based on the entire series of polls up to election day, obtained by applying the **Kalman filter** to a binomial state space model with a local linear trend for the vote intentions of each party and pollster. This approach makes it possible to incorporate, in a coherent way, the information contained in the whole trajectory of the polls.

The dataset used for the analysis consists of three independent categorical variables, Pollster, Party, and Election, and of the response variable defined above, for a total of 165 observations, one for each pollster-party-election combination.

The first analysis shows that the variable **Pollster** is not statistically significant in explaining the relative error, which gives no evidence of systematic differences in reliability between polling organizations. By contrast, there is clear evidence of **systematic biases** associated with the combinations of Party and Election. This suggests that errors in the estimates of vote intentions depend on the political and electoral context and are shared by all pollsters.

The second analysis, based on the absolute value of the relative error, confirms this result: once the context is accounted for through Party, Election, and their interaction, the pollsters analyzed appear to be essentially **interchangeable** in terms of **reliability**. In light of these findings, the study closes with a critical discussion of the **poll of polls**, which does not offer a solution to the structural limitations of pre-election polls.

The main references for this work are {% cite gelman2021failure %} and {% cite shirani2018disentangling %}.

The full code and the technical details are available in the [GitHub repository](https://github.com/TommasoMenghini/Reliability-and-Systematic-Biases-of-Polling-Organizations).
