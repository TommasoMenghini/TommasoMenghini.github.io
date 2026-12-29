---
ref: article-samples
lang: en
layout: article
title: Probability and nonprobability samples compared
description: How they are built, which errors they involve, and when they can be used.
permalink: /en/articles/probability-nonprobability-samples/
date: 2026-12-29
---

## Two ways of selecting a sample

A survey collects information on part of a population, the **sample**, in order to draw conclusions about the whole. How far these conclusions can be trusted depends largely on how the sample is selected.

In a **probability sample**, units are drawn at random and each person in the population has a known, nonzero probability of being included. In a **nonprobability sample**, this probability is unknown. People often self-select, for example by clicking on an ad or signing up for a panel.

<div class="art-table"><table><thead><tr><th></th><th>Probability</th><th>Nonprobability</th></tr>
</thead>
<tbody>
<tr><th>Selection</th><td>Random</td><td>Nonrandom</td></tr>
<tr><th>Sampling frame</th><td>Available</td><td>Not available</td></tr>
<tr><th>Inclusion probability</th><td>Known and greater than zero</td><td>Unknown</td></tr>
<tr><th>Inference</th><td>Based on sampling theory</td><td>Dependent on model assumptions</td></tr>
<tr><th>Cost and time</th><td>High</td><td>Low</td></tr>
<tr><th>Main challenge</th><td>Nonresponse</td><td>Selection bias</td></tr>
</tbody>
</table></div>

### The role of the sampling frame

The **sampling frame** is the list of population units from which the sample is drawn, such as a population register or a list of addresses. A nonprobability sample does not have one. An online panel does keep a list of its members, but that list contains only people who chose to join.

The absence of a sampling frame has three consequences:

<div class="art-cards art-three"><div><h3>No random selection</h3>
<p>Without a list of the population, units cannot be selected at random.</p>
</div>
<div><h3>No design weights</h3>
<p>These weights are the inverse of the inclusion probability, which in this case is unknown.</p>
</div>
<div><h3>Indistinguishable errors</h3>
<p>It is impossible to tell whether a person is missing because they were not reached or because they did not respond.</p>
</div>
</div>

## When errors become selection bias

All surveys are affected by a broad range of errors, some due to sampling and others not. Together they make up the **total survey error**, which covers both measurement and representation at every stage of a survey, from design to analysis. The main ones are:

<dl class="art-terms"><dt>Coverage error</dt>
<dd>The sampling frame does not match the target population. A telephone survey, for instance, will never reach people who do not own a telephone.</dd>
<dt>Sampling error</dt>
<dd>The opinions of a random sample of 1,000 people can hardly be expected to mirror those of the entire population perfectly. This is the most manageable error, since it shrinks as the sample size increases.</dd>
<dt>Nonresponse error</dt>
<dd>People who do not respond differ systematically from those who do.</dd>
<dd class="art-aside">A particular case is <strong>differential nonresponse</strong>: in election polls, supporters of a party that is performing well are more inclined to respond, while those of a party in decline are less willing to take part.</dd>
<dt>Measurement error</dt>
<dd>The interview instrument influences the answer, for example through question wording.</dd>
</dl>

In a probability sample, these errors can be studied separately. In a nonprobability sample, by contrast, the first three can no longer be told apart and are referred to collectively as **selection bias**.

<div class="art-errors"><p class="art-head">Probability sample</p>
<span></span><p class="art-head art-head-right">Nonprobability sample</p>
<ul><li>Coverage</li>
<li>Sampling</li>
<li>Nonresponse<span>including differential nonresponse</span></li>
</ul>
<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17h26M19 7l10 10-10 10" fill="none" stroke="currentColor" stroke-width="4"/></svg>
<div class="art-merged">Selection bias</div>
<p class="art-both"><strong>Measurement error:</strong> present in both cases</p>
</div>

Consider a questionnaire promoted on Facebook. Anyone who has no internet access, does not use Facebook, or ignored the ad is automatically excluded from the survey. Information is available only on those who took part, so the weight of each exclusion cannot be quantified.

Collecting more responses does not solve the problem: the estimate becomes more precise, but the selection bias remains.

## Where nonprobability samples come from

A nonprobability sample can be obtained in several ways, which are often combined. The most common include:

<div class="art-cards"><div><svg viewBox="0 0 240 74" aria-hidden="true"><circle cx="30" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M21 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="54" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M45 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="78" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M69 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="102" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M93 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="138" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M129 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="162" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M153 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="186" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M177 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="210" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M201 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><path d="M20 62h92M128 62h92" stroke="var(--global-text-color-light)" stroke-width="3"/></svg>
<h3>Quota sampling</h3>
<p>The composition of the sample is set in advance, for example by gender and age, and responses are collected until each quota is filled.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M0 26q30-14 60 0t60 0 60 0 60 0M0 60q30-14 60 0t60 0 60 0 60 0" fill="none" stroke="var(--global-text-color-light)" stroke-width="3"/><circle cx="34" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M25 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="82" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M73 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="206" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M197 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><rect x="122" y="18" width="50" height="40" rx="5" fill="var(--global-theme-color)"/><path d="M131 32h32M131 43h20" stroke="var(--button-text)" stroke-width="4"/></svg>
<h3>River sampling</h3>
<p>A banner or pop-up invites people visiting a website to fill in the questionnaire.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M22 32l34-16v44l-34-16z" fill="var(--global-theme-color)"/><path d="M66 30l26-9M66 38h28M66 46l26 9" stroke="var(--global-theme-color)" stroke-width="4"/><circle cx="122" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M113 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="150" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M141 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="178" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M169 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="206" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M197 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/></svg>
<h3>Recruitment through ads</h3>
<p>Participants are reached through social media ads aimed at specific groups.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M34 38L100 18M34 38L100 58M100 18L172 12M100 18L172 36M100 58L172 60" stroke="var(--global-text-color-light)" stroke-width="3"/><circle cx="34" cy="38" r="10" fill="var(--global-theme-color)"/><circle cx="100" cy="18" r="8" fill="var(--global-text-color)"/><circle cx="100" cy="58" r="8" fill="var(--global-text-color)"/><circle cx="172" cy="12" r="7" fill="var(--global-text-color)"/><circle cx="172" cy="36" r="7" fill="var(--global-text-color)"/><circle cx="172" cy="60" r="7" fill="var(--global-text-color)"/></svg>
<h3>Snowball sampling</h3>
<p>Participants invite people they know. This is useful for hard-to-reach populations.</p>
</div>
</div>

Quota sampling may resemble stratified sampling, but it lacks both a sampling frame and random selection. Quotas ensure similarity to the population only on the variables chosen.

## Is the probability sample still the gold standard?

Probability samples have their own challenges. In the United States, the response rate of many political polls is below 10%, so a sample drawn at random may no longer be representative once the responses have been collected. This raises a question: if both types of sample require adjustment, is the cost of a probability sample still justified?

Cornesse et al. (2020) reviewed the studies that compare the two approaches against external reference data, such as censuses and election results.

<div class="art-figure"><h3>Probability samples are more accurate in 17 out of 25 studies</h3>
<div class="art-dots" role="img" aria-label="25 dots, one per study: 17 in favor of probability samples, 8 with no overall superiority"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i></div>
<div class="art-legend"><div><i></i><span><strong>17</strong> probability sample more accurate</span></div>
<div class="art-hollow"><i></i><span><strong>8</strong> no overall superiority of the probability sample</span></div>
</div>
<p>Univariate estimates, such as means and percentages. Count based on Table 1 in Cornesse et al. (2020).</p>
</div>

The advantage is less clear when the focus is on relationships between variables. In addition, weighting was in most cases not enough to remove the bias of nonprobability samples. The authors recommend that researchers keep using probability samples.

This does not rule out nonprobability samples, which can be suitable for:

- testing a questionnaire;
- exploring a phenomenon and formulating hypotheses;
- running experiments with random assignment to groups;
- studying hard-to-reach populations.

### Integrating the two samples

The two approaches can also be combined, in two directions:

<div class="art-cards art-pair"><div><h3>Probability corrects</h3>
<p>A high-quality probability sample serves as a reference for computing the weights assigned to the units of the nonprobability sample.</p>
</div>
<div><h3>Nonprobability supports</h3>
<p>When the probability sample is small, nonprobability data add information and can make the estimates more precise at a limited cost.</p>
</div>
</div>

Integration also relies on assumptions, in particular that the available variables explain the selection mechanism. Probability samples therefore remain the reference for inference about a population, while nonprobability samples can complement them or serve different purposes.

<div class="art-refs"><p><strong>References</strong></p>
<p>Cornesse, C. et al. (2020). <a href="https://doi.org/10.1093/jssam/smz041">A review of conceptual approaches and empirical evidence on probability and nonprobability sample survey research</a>. <i>Journal of Survey Statistics and Methodology</i>, 8, 4–36.</p>
<p>Gelman, A. (2021). <a href="https://doi.org/10.1080/2330443X.2021.1971126">Failure and success in political polling and election forecasting</a>. <i>Statistics and Public Policy</i>, 8(1), 67–72.</p>
<p>Rohr, B. et al. (2024). <a href="https://doi.org/10.15465/gesis-sg_en_050">When are non-probability surveys fit for my purpose?</a> GESIS Survey Guidelines.</p>
<p>Salvatore, C. <i>Survey Data Integration, Day 1: Nonprobability samples</i>. Slides from the GESIS course.</p>
<p>Wiśniowski, A. et al. (2020). <a href="https://doi.org/10.1093/jssam/smz051">Integrating probability and nonprobability samples for survey inference</a>. <i>Journal of Survey Statistics and Methodology</i>, 8, 120–147.</p>
</div>
