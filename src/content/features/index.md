---
layout: feature.njk
title: Features
permalink: /features/
class: featurepage
features:
Whitepaper: <p></p>
---

You can find the code [here](https://gitlab.coko.foundation/kotahi/kotahi). To see your feature ideas added to Kotahi [join the Kotahi community](http://lists.kotahi.community/listinfo.cgi/discuss-kotahi.community)!

{% featureTable %}
{% featureTitle "Stack" %}
{% feature "Stack" %}
{% feature "Node" %}
{% feature "React" %}
{% feature "Expressjs" %}
{% feature "GraphQL" %}
{% feature "Postgres" %}
{% feature "Minio" %}
{% feature "CokoServer" %}

{% featureTitle "Tests" %}
{% feature "Tests" %}
{% feature "Continuous Integration" %}
{% feature "Cypress" %}

{% featureTitle "Deployment" %}
{% feature "Deployment" %}
{% feature "Docker" %}

{% featureTitle "Microservices" %}
{% feature "Microservices" %}
{% feature "XSweet (MS Word conversion)" %}
{% feature "Pagedjs (PDF rendering)" %}
{% feature "Anystyle (Citation parser)" %}
{% feature "FLAX (Publishing frontend)" %}

{% featureTitle "Integrations" %}
{% feature "Integrations" %}
{% feature "Import API" %}
{% feature "Export API" %}
{% feature "Sciety" %}
{% feature "bioRxiv" %}
{% feature "medRxiv" %}
{% feature "PubMed" %}
{% feature "EuropePMC" %}
{% feature "Semantic Scholar" %}
{% feature "ORCID" %}
{% feature "CrossRef" %}
{% feature "Hypothesis" %}
{% feature "COAR notify", "23q3" %}
{% feature "DocMaps" %}
{% feature "SSO Support" %}
{% feature "FLAX" %}
{% feature "ROR" , "23q3" %}

{% featureTitle "Features" %}
{% feature "Features" %}

{% featureTitle "General" %}
{% feature "General" %}
{% feature "Modern interface" %}
{% feature "Role based" %}
{% feature "Single Login for all roles" %}
{% feature "1 User, multiple roles" %}
{% feature "Integrated dashboards" %}
{% feature "Open Source" %}
{% feature "White labelable" %}
{% feature "Intuitive UI" %}
{% feature "S3 compatible storage" %}

{% featureTitle "System" %}
{% feature "System" %}
{% feature "End to End Solution" %}
{% feature "Single Source Publishing" %}
{% feature "Multitenancy (seperate groups)" , "23q1" %}
{% feature "Multitenancy (move data between groups)", "23q4" %}
{% feature "Configureable workflows" %}
{% feature "Plugin architecture" , "23q1" %}

{% featureTitle "Workflows" %}
{% feature "Workflows" %}
{% feature "Journal workflows" %}
{% feature "Preprint reviews" %}
{% feature "PRC workflows" %}
{% feature "Conference proceedings workflows" %}
{% feature "Review-only workflow" %}
{% feature "Submission-only workflow" %}
{% feature "Production-only workflow" %}
{% feature "Micropubs workflows" %}
{% feature "Arbitary workflows (book reviews, funding proposals etc)" %}

{% featureTitle "Admin" %}
{% feature "Admin" %}
{% feature "User management" %}
{% feature "Customisable submission forms" %}
{% feature "Customisable review forms" %}
{% feature "Customisable decision forms" %}
{% feature "Editorial team management" %}
{% feature "Customisable workflows" %}
{% feature "Frontend configuration manager", "23q1" %}
{% feature "Customisable manuscripts table display" %}
{% feature "Payment Processor" , "23q3" %}

{% featureTitle "Notifications and communications" %}
{% feature "Notifications and communications" %}
{% feature "Live chat (editorial team)" %}
{% feature "Live chat (with author)" %}
{% feature "Video calls (editorial team)" %}
{% feature "Email notifications" %}
{% feature "Event notifications", "23q1" %}
{% feature "Task notifications" %}
{% feature "Presence indicators" %}
{% feature "Create / customise email notification templates (backend)" %}
{% feature "Interface to draft email notifcations (frontend)", "23q2" %}
{% feature "Threaded discussions" %}

{% featureTitle "Submission" %}
{% feature "Submission" %}
{% feature "Author dashboard" %}
{% feature "User profile pages" %}
{% feature "Automatic ingestion" %}
{% feature "Manual submission" %}
{% feature "Ad-hoc submission" %}
{% feature "Invited submissions" %}
{% feature "Author invitation" %}
{% feature "Attachments" %}
{% feature "URL submission support" %}
{% feature "Inbrowser article editing" %}
{% feature "Citation parsing" %}
{% feature "Docx ingestion" %}
{% feature "Submission attachments (LaTeX, zip files etc)" %}
{% feature "Support data attachments" %}
{% feature "Validate DOIs on submission/import" %}

{% featureTitle "Article Editing" %}
{% feature "Article Editing" %}
{% feature "Math support" %}
{% feature "Semantic markup" %}
{% feature "Citation parsing" %}
{% feature "Tables" %}
{% feature "Images" %}
{% feature "Comments" %}
{% feature "Track changes" %}
{% feature "Concurrent editing", "23q2" %}
{% feature "Asset manager" %}

{% featureTitle "Editorial" %}
{% feature "Editorial" %}
{% feature "Editorial dashboard" %}
{% feature "Tokenised reviewer invitations" %}
{% feature "Tokenised author Invitations" %}
{% feature "Manuscript sorting" %}
{% feature "Customisable taxonomy" %}
{% feature "Peer review cycle overview dashboard", "23q1" %}
{% feature "Versioned manuscript and metadata" %}
{% feature "Archiving submissions" %}
{% feature "State indicators" %}
{% feature "Manuscrupt grouping" %}
{% feature "Simple search" %}
{% feature "Advanced expression search" %}

{% featureTitle "Task Management" %}
{% feature "Task Management" %}
{% feature "Task manager" %}
{% feature "Customisable Task Templates" %}
{% feature "Duration and Date Tracking" %}

{% featureTitle "Review" %}
{% feature "Review" %}
{% feature "Reviewer Dashboard" %}
{% feature "Customisable review process" %}
{% feature "Double blind" %}
{% feature "Single blind" %}
{% feature "Open peer review" %}
{% feature "Shared review writing" %}
{% feature "Independent review writing" %}

{% featureTitle "Production" %}
{% feature "Production" %}
{% feature "Push button JATS export" %}
{% feature "Push button PDF export" %}
{% feature "Push Button HTML Export" %}
{% feature "Automated typesetting" %}
{% feature "Copy editing" %}
{% feature "Author proofs" %}
{% feature "Corrections" %}
{% feature "Semantic tagging (XML markup)" %}
{% feature "Math" %}

{% featureTitle "Publishing" %}
{% feature "Publishing" %}
{% feature "Customisable publishing" %}
{% feature "Easily 'select and publish' form field data" %}
{% feature "Publish anywhere" %}
{% feature "Staged publishing" %}
{% feature "FLAX management UI", "23q3" %}

{% featureTitle "Reports" %}
{% feature "Reports" %}
{% feature "Realtime reports" %}
{% feature "Summary" %}
{% feature "By role" %}
{% feature "Date range filtering" %}
{% feature "Status board" %}
{% endfeatureTable %}
