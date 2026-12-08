# My-First-Website

## Site structure

- `index.html` - Home page with a live weather lookup.
- `projects.html` - Projects and work page.
- `about.html` - About, interests, learning list, and contact form.
- `css/styles.css` - Shared responsive styles.
- `js/weather.js` - Home-page weather lookup interaction.
- `js/about.js` - Learning-list, fact, and contact-form interactions.

## Accessibility and visual design

- **WAVE fixes:** Added a skip-navigation link to all three pages, explicit labels for every form control, semantic `fieldset` and `legend` grouping for the contact form, and associated inline error messages with `aria-describedby`.
- **WAVE fixes:** Moved validation errors out of the page title and heading structure, added descriptive image text, and gave dynamic status regions appropriate `role` or `aria-live` attributes.
- **Contrast fixes:** Navy text (`#183244`) on light surface (`#F1F3EF`) has an approximately 11.91:1 ratio, navy text on white (`#FFFFFF`) has approximately 13.30:1, and the site header/main text combinations meet WCAG AA.
- **Contrast fixes:** Large and normal text was checked against the actual surrounding background; decorative coral borders do not serve as normal-text foregrounds.
- The contact form validates required fields and email format, then blocks submission and focuses the first invalid control.
- Dynamic learning-list and weather status text uses accessible live regions and keyboard-operable buttons or form controls.
- **Gestalt principle - Proximity:** Related text, controls, links, and headings are grouped inside the same panel, so visitors perceive each section as one unit.
- **Gestalt principle - Similarity:** The repeated navy, coral, soft neutral surfaces, panel borders, and typography make elements that serve similar purposes look consistently related across all three pages.
