---
layout: newsSingle.njk
tags: news
date: 2022-04-01T12:53:05.979Z
author: "kotahi team "
title: Export print-ready PDFs from Kotahi
picture: /static/images/uploads/pagedjs_download_pdf.png
---
This week we release we released an integration with [Pagedjs](https://pagedjs.org/). You can now export print-ready PDFs from the Wax Production editor with a single click. 

Word comments imported into Kotahi are converted to HTML using [XSweet](https://xsweet.org/) pipelines. Content is edited in the [Wax](https://waxjs.net/) word processor, with the option to export as PDF, JATS XML and HTML in the Production editor. 

Manuscript metadata such as title, abstract, author names, date accepted, date released, corresponding author email address etc. are captured in the submission form and made available to Pagedjs via graphql. A graphql endpoint also provides the CSS used to style the PDF. For now, each instance will utilise a single stylesheet. In the future, when exploring multitenant workflows we'll incorporate support for multiple stylesheets.