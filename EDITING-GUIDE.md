# Editing your website

You can update this website by editing a few plain text files. Use a code editor, or a text editor in plain-text mode. Do not use Word or a rich-text document to edit code.

## Current GitHub workflow

Edit `public/content.js` for your bio and external article links. The dated roles, focus areas, and “What’s next” text are in `public/index.html`. Commit changes to `main` (or merge a pull request into `main`) to trigger GitHub Pages and your connected Vercel deployment.

The current résumé file is `public/assets/Resume_ShrishtiSinha_.pdf`. Replace it with your next PDF, then update the version after `?v=` in `resumeUrl` so browsers load the replacement. The same photo is used in the main portrait and in the photo-based SVG logo/browser icon.

## Which file does what?

| File inside `public` | What you change there |
| --- | --- |
| `content.js` | Your bio, résumé link, contact links, projects/roles, and articles |
| `index.html` | Main headline, navigation labels, section introductions, and interests |
| `styles.css` | Main layout, colors, and text sizes |
| `portrait.css` | Portrait/logo sizing and styles for new work and writing |
| `theme.css` | Section contrast, education layout, and work cards |
| `experience.css` | Landing screen, moving circles, scroll reveals and the purple cursor effect |
| `clarity.css` | Icon badges, biography blocks, contribution bullets and readable contrasts |
| `experience.js` | Motion controls, section reveals and cursor interactions |
| `app.js` | Navigation and the code that displays your editable content |
| `assets/` | Your illustration, logo, PDF résumé, and other files |

Keep the file names, quotation marks, commas, and brackets. Save changes, then refresh the browser. If the page stops updating after an edit, undo the last change and check those marks.

## Add or replace your résumé

1. Save your PDF as `resume.pdf` inside `public/assets/`.
2. In `public/content.js`, find `resumeUrl: ''` and change it to:

```js
resumeUrl: 'assets/resume.pdf',
```

3. Save the file and refresh the page. The button will become “View my résumé” and open the PDF in a new tab.
4. Upload the whole updated `public` folder, including the PDF. To replace your résumé later, replace that PDF and upload again.

The PDF becomes accessible to visitors who can access the site. Include the contact details you want readers to see.

## Update your bio or links

Edit `aboutParagraphs` in `content.js` for the introductory biography box. The first item is the lead paragraph. Edit `aboutHighlights` for the separate Experience, Current contributions and Outside work blocks. Each block has a `title`, an `icon`, and either `body` text or a list of `points` with a `label` and `body`. For text with apostrophes, use double quotes around the whole item, or backticks for longer text.

Your existing Calendly, email, and LinkedIn links are already filled in. To change them, replace the values of `calendlyUrl`, `email`, or `linkedinUrl`. Empty values hide the corresponding contact link; an empty résumé or Calendly URL shows its coming-soon state.

To change the homepage headline or interests, open `index.html`, search for the exact visible words, and replace the text between the HTML tags. Keep tags such as `<h1>`, `<p>`, and `<br>`.

## Add an external article or work sample

Replace `work: []` with a list like this, using your real information:

```js
work: [
  {
    title: "Your project or role title",
    detail: "What you did, what you learned, and the outcome.",
    url: ""
  }
],
```

Leave `url` empty if you do not have a link. Otherwise use a full HTTPS address, or a path to a file in `assets`. Add another object after the first one to add more entries; separate objects with a comma.

Entries appear under “Blogs” inside Work & résumé. Each item can also include an optional `linkLabel`, such as `Read blog post`. Edit the dated experience entries in `public/index.html`.

## Optional: publish longer on-site writing

Keep external blog posts in `work` so they appear once under Blogs. The separate writing section stays hidden while `writing` is empty. To publish a longer piece directly on this website, replace `writing: []` with a list like this. The example below is a template, not an article already on your site:

```js
writing: [
  {
    title: "Your article title",
    date: "Month Year",
    excerpt: "A short introduction to the piece.",
    body: `Your first paragraph goes here.

Your second paragraph goes here.`,
    url: ""
  }
]
```

Use backticks around `body` to write multiple lines. A blank line starts a new paragraph. Text is displayed as plain text, not HTML or Markdown. Clicking the article title expands the piece.

If your article is on another website, set `url` to its HTTPS address. You can leave `body` empty and use an excerpt plus that link. An article needs a title and either body text or a valid link to appear. The coming-soon message disappears when at least one article is added.

## Preview and upload changes

Open `public/index.html` locally and check your text, résumé, and contact links. For a server preview, you can also run this optional command from inside the `public` folder if Python is installed:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Stop the preview with Ctrl+C when finished.

Upload the updated `public` folder to the existing project on your host. Replacing your local files alone does not change the hosted site. If the old version still appears, refresh without cache or open a private browser window.

## Using Overleaf for your résumé

Overleaf is a LaTeX document editor. Keep the website's HTML, CSS, and JavaScript on a website host. You can create your résumé in Overleaf, compile it, then download the PDF. Save the downloaded file as `public/assets/resume.pdf` and set `resumeUrl` as shown above. Re-upload your website folder whenever you replace the PDF; Overleaf edits do not automatically update the website.

[Overleaf overview](https://docs.overleaf.com/getting-started/how-do-i-use-overleaf) · [PDF download instructions](https://docs.overleaf.com/managing-projects-and-files/downloading-a-project)


## Education, next roles and the background

The education, final-year master’s thesis and INSPIRE Scholarship details are in `public/index.html`, under `education`. The next-role interests are under `next-roles-title` in the same file. The dated University College London entry also identifies the master’s thesis and research group. Keep ranks and experience claims accurate.

Section and work-card colors are in `public/theme.css`. The portrait-led landing screen and moving circles are styled in `public/experience.css`.



## Work overview cards

All six experience entries are visible together in `public/index.html`, inside `experience-grid`. Each `experience-card` contains the employer, role, dates, a short contribution summary and any optional `experience-detail` dropdown. Edit those entries to update your work history.

The Blogs section is below the experience cards. Its entries still come from `work` in `public/content.js`.

The shared work-card font and layout rules are at the end of `public/theme.css`. Contribution summaries, expanded detail text and blog descriptions use `1.125rem` (18px at the browser’s default setting).


## Landing screen and scroll experience

The greeting, portrait and “Explore my work” button are at the start of `public/index.html`, under `landing-stage`. The button goes straight to the work cards; “Scroll to explore” starts with the About section. Your background and professional interests are editable in `public/content.js` as before.

The moving line of circles, section reveal styles and purple cursor emoji are in `public/experience.css`. Their controls and behaviour are in `public/experience.js`. The animation can be paused, and visitors who prefer reduced motion get a still background unless they choose to play it. The cursor emoji is limited to mouse/precise pointers; touch and keyboard navigation keep their standard behaviour. All content remains readable if the enhancement script is unavailable.


## Icons and readable contribution points

`public/clarity.css` controls the icon badges, short biography blocks and highlighted work points. The icon drawings are the small `icon-definitions` SVG symbols near the start of `public/index.html`; they do not require external image files or a font service.

Each work entry uses `contribution-points`: every list item contains a decorative `point-icon` and the actual text in `point-copy`. To emphasise an existing result or key phrase, wrap only those words in `<strong>...</strong>`. Keep the descriptions and numbers accurate. The longer project dropdowns remain below the points.

Bio block icons use names such as `research`, `chart`, `globe`, `leaf`, `strategy`, `briefcase`, `check`, `project`, `pen`, `music`, `graduation`, `award`, `heart`, `spark` or `science`. Icons are decorative; keep the visible text labels so the content is understandable without them.

The small floating landing icons pause with the same motion control as the moving circles. Music remains confined to the Outside work block.

## Organisation logos

Official logo artwork is stored in `public/assets/organisations/`. `sources.json` records the original official URLs. The logos use `object-fit: contain` so they are not cropped or stretched, and the original colours are preserved. UCL's white mark sits on a dark tile for contrast.

Work and education logos are beside their visible organisation names in `public/index.html`. Biography points, biography highlights and blog entries in `public/content.js` can also use an optional `organisation` field: `wells-fargo`, `ucl`, `bits-pilani`, `cdr-fyi`, `net-zero-tracker` or `max-planck`. The allowed files are mapped in `public/app.js`; a missing or unrecognised field leaves the normal icon or name in place. Keep the visible name and the role descriptions accurate.

The Max Planck Institute for Evolutionary Biology logo is the exact image supplied by Shrishti. It appears in the background summary and work card without cropping or recolouring.

The biography’s Experience heading sits above the whole card grid so the first Wells Fargo logo and the current-contribution logo align. The Outside work block uses `icons: ["music", "dining"]` to show both music and food interests; an `icons` array can contain up to two supported symbol names. The bold thesis heading and dates are under `education-thesis-title` in `public/index.html`.

## Headline contrast

Experience, Education and How I work use the same `section-heading-banner` style: a muted lavender bar, dark plum text and a larger bold title above the content. Education details sit inside `education-panel`, below its heading, so its placement matches Experience. Major page headings have accent rules, while card headings use a smaller bold style. The shared rules are at the end of `public/clarity.css`; keep reading areas light and retain the distinction between section headlines and card titles.
