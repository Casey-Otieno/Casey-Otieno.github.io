# Casey Otieno — Data Science & AI Portfolio

A dark, responsive engineering portfolio for my data science, Python development, AI evaluation and language-data work. Includes an animated SVG workflow illustration, project filters, detailed case studies and public Kaggle notebooks.

**Website address after publishing:** https://casey-otieno.github.io/caseyotieno.github.io/

- [GitHub](https://github.com/Casey-Otieno)
- [Kaggle](https://www.kaggle.com/caseyotieno)
- [Email](mailto:case4153@gmail.com)

## What's included

- A responsive homepage with project filters, experience, skills and contact information.
- Case studies for freight rate prediction, Nuru Women, hybrid document retrieval, coding evaluation and Appen Experts projects.
- A Kaggle section linking to House Rent Prediction and March Machine Learning Mania 2026.
- A printable résumé at `resume.html`.
- An optional GitHub profile README in `extras/PROFILE_README.md`.

## Run locally

No installation or build step is required. Open `index.html` in your browser.

For a local server, run this in the folder and open http://localhost:8000:

```powershell
py -m http.server 8000
```

On Linux/macOS, use `python3 -m http.server 8000`.

## Publish on GitHub Pages

Follow [PUBLISH.md](PUBLISH.md) for the exact Windows commands and GitHub settings.

This build targets your existing **`Casey-Otieno/caseyotieno.github.io`** repository. The repository page displays source files; GitHub Pages serves the portfolio at the separate website address above. Keep `index.html` at the repository root and publish from **main / (root)**.

## Edit the content

| File | Content |
| --- | --- |
| `index.html` | Introduction, project cards, Kaggle notebooks, experience and skills |
| `projects/*.html` | Detailed case studies |
| `resume.html` | Printable résumé |
| `styles.css` | Colours, typography, responsive layout and print styles |
| `script.js` | Mobile menu, project filters and print button |
| `assets/favicon.svg` | Initials icon |
| `extras/PROFILE_README.md` | Separate GitHub profile text |

The files are plain HTML/CSS/JavaScript. You do not need a package manager or a JavaScript framework to maintain them. Essential content and links work without JavaScript. Filters and the collapsed mobile menu are progressively enhanced.

To export the résumé, open `resume.html`, choose **Print / save as PDF**, then select **Save as PDF** in your browser. Review the preview before saving.

## Content and evidence

Content was prepared from Casey's CV and confirmed details, public GitHub repositories, public Kaggle notebooks and the supplied Appen Experts project dashboard, reviewed on 9 December 2026.

- Employment dates follow the corrected CV: Turing starts September 2024.
- Appen is described as current project work; no start date, completed volume or performance scores are invented.
- Freight metrics are recorded historical holdout results from the [committed results file](https://github.com/Casey-Otieno/freight-rate-prediction/blob/main/freight_rate_solution/artifacts/holdout_metrics.csv). They were not independently retrained as part of building this website.
- The Kaggle bronze badge refers to the March Mania **notebook**, not a competition medal or a global ranking.
- Team projects distinguish Casey's contributions from the whole team's work.
- Retrieval extensions such as image embeddings are not represented as completed features.

There is no analytics script, tracking pixel, contact-form service or external font dependency. Contact links open an email application. Private client work and the Appen dashboard image are not included in the repository.

## Technical checks

All seven HTML pages were checked for local files, fragment links and a single main heading. JavaScript syntax was checked with Node. The CSS includes mobile layouts, visible keyboard focus, reduced-motion support and print styles. The hero diagram is illustrative; its animation is decorative and does not display live execution or telemetry. Interactive browser and viewport checks could not be run in the preparation environment, so preview locally and try the menu, filters and résumé print view before publishing. GitHub Pages deployment takes place after the owner pushes the code and enables Pages.

## GitHub profile README

The website repository and profile README are separate. Copy `extras/PROFILE_README.md` into a **public repository named `Casey-Otieno`** as its root `README.md` to display it on the GitHub profile. See [GitHub's instructions](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme).

## References for publishing

- [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
