# TODO - AquaGuard Fixes

## Hamburger menu (About + Contact)
- [x] Fix mobile hamburger button clickability (z-index/pointer-events) for about.html and contact.html.
- [x] Ensure the about.js/contact.js sidebar toggle code matches the CSS class used to show sidebar.


## Submit.Sample -> Results + Records
- [ ] Update sample-steps.js so the Analyze action saves a full record payload (sampleId, source, date, score/status, and any fields needed by results/records pages).
- [ ] Update results.html/rendering (likely script.js) to read the latest saved record from localStorage and replace the static placeholder content.
- [ ] Update records.html to show correct status values from saved records.



