# RFM Customer Segmentation & K-Means Cohort Explorer

Live Demo: https://e6nola.github.io/rfm-customer-segmentation-studio/

## Overview

An interactive Customer Relationship Management (CRM) and retail analytics workbench for **Recency, Frequency, and Monetary (RFM)** scoring and **K-Means (k = 4) cohort clustering**. Designed for Information Systems & Business Intelligence workflows, it translates raw buyer transaction summaries into weighted RFM scores, dynamic visual cluster distributions, and segment-specific retention playbooks.

## Key Features

- **4,275-Buyer Cohort Baseline + Custom CSV Ingestion**: Preloaded with a 4,275-buyer cohort baseline (36 representative profiles) plus an instant CSV paste parser (`customer_id,name,region,recency_days,frequency,monetary`) to score custom datasets.
- **Interactive R / F / M Weight Sliders**: Dynamically re-weights Recency, Frequency, and Monetary dimensions and recalculates K-Means cluster centroids in real time.
- **Dynamic SVG Cluster & Quadrant Chart**: Responsive inline SVG scatter plot mapping Frequency vs. Monetary spend, weighted RFM bubble sizing, median quadrant crosshairs, cluster centroids, and interactive point inspection.
- **Actionable Marketing Playbook**: Segment-level cards for `Champions`, `Loyal`, `Potential`, and `At-Risk` with live buyer share, revenue contribution, recommended channel, and click-to-filter integration.
- **Search, Filter & CSV Export**: Filter by segment or search customer ID, name, and region, then export the scored cohort table to CSV.
- **Persistent State**: Model weights, filters, and custom CSV records persist in `localStorage` with a one-click **Reset Demo** action.

## Information Systems Context

Customer segmentation is a core analytical CRM capability bridging transactional Order Management Systems (OMS) and marketing automation pipelines. By quantifying recency decay alongside purchase cadence and lifetime spend, IS analysts can prioritize retention spend and quantify revenue exposure in the `At-Risk` tier.

## Author

**Muhammad Sultan Hafidz Herawan (E6nola)**
