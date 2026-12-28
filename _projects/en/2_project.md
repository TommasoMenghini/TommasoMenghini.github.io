---
ref: project-2
lang: en
layout: page
title: The Milan Housing Market
description: Generalized Additive Models for predicting house prices in Milan
permalink: /en/projects/2_project/
img: assets/img/IMG_6576.JPG
importance: 2
related_publications:
  - gelman_hill_2006
  - wood2003
---

<div class="row mt-3 mb-5">
  <div class="col-md-6">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">📄 Report</h5>
        <p class="card-text">Full report in PDF (in Italian).</p>
        <a href="/assets/pdf/report_menghini.pdf" class="btn btn-primary" target="_blank">
          Download PDF
        </a>
      </div>
    </div>
  </div>
</div>


In this project, I analyze and model house prices in the city of Milan using **Generalized Additive Models (GAMs)**.
The goal is to build an interpretable predictive model that captures the relationship between house prices and the main structural and contextual characteristics of the properties.

The dataset consists of **8,000** real estate listings in the city of Milan, described by 16 covariates covering structural characteristics, location, information on the building, and the features of each home, in addition to the response variable: the selling price.

One of the main challenges of the project is the large number of **missing values** (more than 5,600), which makes simple approaches such as dropping incomplete observations inadequate.
Rather than discarding a substantial part of the data, I adopted an **iterative regression imputation** strategy, in which missing values are imputed through a sequence of univariate models, each chosen according to the nature of the variable to be imputed.

This approach keeps the imputation process statistically coherent and interpretable, while preserving most of the available information.

To guarantee positive price predictions, the response variable was modeled on the **logarithmic scale**.
An initial linear regression model revealed **nonlinear** relationships between house prices and some key predictors, such as square meters and condominium fees.

For this reason, I used a **Generalized Additive Model**, which combines nonparametric smooth terms for the variables with nonlinear effects and linear terms for the remaining covariates.

In particular, square meters, condominium fees, and the total number of floors were modeled using *thin plate regression splines*, with smoothing parameters selected via REML.

This choice offers a good compromise between predictive performance and interpretability, since the partial effect of each predictor can be examined directly.

The **GAM** effectively captures the diminishing marginal effect of square meters on house prices, while the effects of some building-related characteristics turn out to be weaker or more uncertain.
The model achieves a **Mean Absolute Error** of about €79,000 on the validation set.

One of the main strengths of this approach is its interpretability: the partial effect plots show how each covariate influences the price while holding all the others fixed.

The main references for this work are {% cite gelman_hill_2006 %} and {% cite wood2003 %}.

The full code and the technical details are available in the [GitHub repository](https://github.com/TommasoMenghini/Milan-Housing).
