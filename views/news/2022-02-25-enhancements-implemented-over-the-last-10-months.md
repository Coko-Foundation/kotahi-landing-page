---
layout: newsSingle.njk
tags: news
date: 2022-02-25T07:12:33.039Z
author: "kotahi team "
title: Enhancements implemented over the last 10 months
picture: /static/images/uploads/screenshot-2022-02-25-at-09.22.05.png
---
Importing content;
- bioRxiv covid-19 search specific API call
- Pubmed API call 
- Manually submit PDFs and supplementary files (using an Object Store) 

Login and general usability;
- Improve log in page instructions 
- New user prompt upon first login to complete/edit profile details
- Including user profile images, preferred username and ORCID across views
- Control panel; splitting-out workflow (notifications & assigning role, reviewers etc.),   manuscript (content) and metadata (form) views 
Adding drag and drop functionality to the form builder

Manuscript submission;
- Advanced settings to parse and/or validate metadata e.g DOIs 
- Ability to hide/view form fields from Author and Reviewers in support of specific workflows 

Manuscript editing;
- Updated Wax word processor to the latest version (multiple smaller UI/UX upgrades); highlighting text, adding comments and notes & headings are now tagged import
- Copyediting work can be done in Wax using a browser plugin e.g. Grammarly
- Added component tagging to Wax editor in support of exporting valid JATS
- Integration with Pagedjs for exporting print-ready PDFs (using an eLife journal article as a default CSS template) 

Manuscript handling;
- Access submission data as well as editing/publishing manuscripts and/or evaluations
- Use labels in support of triage and specific/unique workflow status updates 
- Filtering manuscripts view by status, ad hoc labels and/or topics
- Sorting of Manuscripts by title, date etc.\
- Hide/show metadata fields as required using a config file 

Peer review;
- Discreet vs shared reviews
- Public vs anonymous reviews (single-blind reviews)

Communication;
- Video chat added to Manuscripts page and Editor discussion chat viewport
- Added email notification and templating subsystem; including user/role field mapping as well as automated notifications linked to specific workflow triggers

Production;
- Enhancements to the Wax editor to include component annotations (semantic tags) for exporting valid JATS XML
- Export a print-ready-PDF 

Publishing;
- Publishing to Kotahi’s homepage 
- Developing and publishing to Flax (including a notification indicating successful publishing status)
- Registering peer review and journal article DOIs via Crossref (including a notification indicating successful publishing status)
- Publishing to a spreadsheet 
- Publishing to Hypothe.is

Reports; filter and view system-wide, manuscript and role-specific performance data 

Instances in production;
- eLife (included work done to include a CI pipeline)
- Novel Corona Virus Research Compendium  (included work done to include a CI pipeline)
- Aperture Neuro Journal 
- Biophysics CoLab PRC 

Queued for development in Q1 into Q2… 

Production editor enhancements; 
- Adding additional component annotations e.g acknowledgements 
- Also to Include a metadata placeholder component  in Wax - indicating where data is being pulled from the submission form
- Built-in DTD/XSD XML validation tool  

PRC workflow focus; 
- Handling of editor-author response feedback loops
-Building a customisable Review form, including the ability for the author to provide inline responses to specific Review form comments 
- Curation team (admin) synchronous and asynchronous chat features
- Select and publish specific editor and author peer review feedback to an  endpoint

Reviewer invitation;
- Linking a new user to a review in Kotahi

Multi-tenancy; planning for the inclusion of features such as groups/teams of users and support publishing to multiple journals 

UX/UI improvements; we’re working through a backlog of incremental improvements