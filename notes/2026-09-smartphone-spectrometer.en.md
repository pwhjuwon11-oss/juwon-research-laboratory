---
title: Classifying Microplastic Materials with a Smartphone Spectrometer and Applying It to Environmental Samples
date: 2026-09
project: Smartphone Spectrometer
summary: Entry to the 72nd National Science Exhibition. A smartphone spectrometer and web app classified five plastics with 90.3% Top-2 accuracy and were tested on real laundry-water samples.
---

> Can a smartphone become a microplastic analyzer?

72nd National Science Exhibition (Korea) · High school division, Earth & Environment · Entry No. 1530 · Advisor: Eunyoung Nam

## Summary

I built a **low-cost smartphone spectrometer** and a **web app** that classify five plastics (PP, PET, PS, PC, PA) from their visible-light spectra, with **69.3%** accuracy for the top match and **90.3%** when the top two matches are counted. Comparing results on real laundry-water samples with FT-IR analysis showed its potential as a fast **first-pass screening tool**.

## Motivation

Microplastics reduce photosynthesis and affect ecosystems, but analyzing them requires expensive instruments such as FT-IR and Raman spectrometers, which limits field use. So I asked: **can we build a low-cost analytical device based on a smartphone?**

## Goals

- Optimize the spectrometer's measurement conditions
- Characterize the visible-light spectra of five plastics
- Validate material classification with a web app
- Test first-pass screening on real environmental samples

## The system

Light passes through a light source → sample → slit → diffraction grating → smartphone camera, and the phone captures the visible spectrum. The spectrum is analyzed in my web app (Mobile Spectrum Lab): **capture the spectrum → set the region of interest (ROI) → compare similarity with each material**.

![The smartphone-based spectrometer I built](images/spectrometer-device.jpg)

![Spectrum analysis web app](images/spectrometer-webapp.jpg)

## Study 1 · Building the spectrometer under optimal conditions

Under what conditions can we get sharp, reproducible spectra?

| Grating | CV | Background noise | Mean SNR |
|---|---|---|---|
| Glass | 0.50% | 4.47 | 40.05 |
| Film | 1.10% | 8.33 | 33.20 |

A glass grating, a **0.2 mm** slit and a **4 cm** shooting distance were chosen as optimal, giving stable and reproducible spectra.

## Study 2 · Comparing spectra and building references

Do PP, PET, PS, PC and PA show distinguishable differences in the visible spectrum? After blank correction with a gray spectrum (relative attenuation = 1 − I_sample / I_blank), I built normalized reference spectra for the five plastics. Each material showed a different spectral pattern.

![Normalized reference spectra of five plastics](images/spectrometer-spectra.jpg)

## Study 3 · Web app and classification test

Can plastic materials be classified from visible-spectrum data alone?

| Algorithm | Pearson (trend) | Cosine (direction) | Euclidean (distance) |
|---|---|---|---|
| Accuracy | 53.3% | 65.3% | **69.3%** |

Using Euclidean distance enabled first-pass classification, with a Top-2 accuracy of **90.3%**.

## Study 4 · Testing on real environmental samples

Does the system work on real samples? I collected laundry water, filtered it, selected particles, and analyzed the same samples with both the web app and FT-IR.

| Sample | 1st match (distance) | 2nd match (distance) |
|---|---|---|
| 1 | PA (0.2489) | PC (1.1890) |
| 2 | PS (1.8254) | PA (1.9185) |
| 3 | PA (0.4452) | PC (1.5680) |

FT-IR found PA in 636 of 876 particles, the most common material. Comparing the two confirmed the potential for first-pass screening of real environmental samples.

![Web app results compared with FT-IR](images/spectrometer-field.jpg)

## Results

- Stable spectra obtained
- Reference spectra built for five plastics
- Classification validated: 90.3% Top-2 accuracy
- First-pass screening of environmental samples shown to be possible

## Impact and outlook

Existing analysis relies on expensive precision instruments and lab-based quantitative work. This study enables **qualitative first-pass material screening** with a low-cost smartphone spectrometer (analysis cost per sample from about 600,000 KRW to 0) and a portable web app (results within 2 minutes of capture). It can help select samples for precise analysis, screen environmental samples, and inform material-specific treatment.

> Taking microplastic screening from the lab to the field.
