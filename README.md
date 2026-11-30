# Amro M. El-Adle — academic website

Live at **https://aeladle.github.io** once published. GitHub builds the site automatically every time you save a change; updates appear within a minute or two.

## Publish it (one time)

1. Sign in to GitHub as **aeladle** and create a new **public** repository named exactly `aeladle.github.io`.
2. On the new repo page, choose **uploading an existing file**, drag in everything inside this folder (including the `_includes`, `_layouts`, `assets`, `files` and `images` folders), and click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two, visit https://aeladle.github.io.

## Where things live

| To change… | Edit this file |
|---|---|
| Bio and research interests | `index.md` |
| Papers, working papers, grants, awards | `research.md` |
| Courses and service | `teaching.md` |
| Sidebar (title, email, profile links) | `_includes/sidebar.html` |
| Top menu | `_includes/masthead.html` |
| Colors and fonts | `assets/css/style.css` |

You can edit any of these directly on github.com: open the file, click the pencil icon, make the change, and click **Commit changes**.

## Common updates

**Add a paper.** Copy an existing entry in `research.md` and change the text. The pattern is:

```
- **Paper Title**<br>
  Coauthor One, **Amro M. El-Adle**, and Coauthor Two. ***Journal Name***, 2026. – [[Paper]](https://doi.org/...)
```

**Move a paper from Working Papers to Publications.** Cut the entry, paste it at the top of the Publications list, and replace the status (e.g., *Minor Revision at Omega*) with the journal, year and DOI link.

**Add sub-bullets under a paper** (awards, media, presentations). Indent four spaces:

```
- **Paper Title**<br>
  with Coauthor. ***Under Review at Journal***
    - Finalist, Best Paper Award, 2026
```

**Add your photo.** Upload a square image named `profile.jpg` into the `images` folder. Until then the sidebar shows your initials.

**Your email is spam-protected.** The address never appears whole in the page's code; it is pieced together in the visitor's browser only when they click "Email". To change it, edit the `data-u` and `data-d` values in `_includes/sidebar.html` — they are the name and domain written backwards (e.g., `aeladle` → `eldalea`, `odu.edu` → `ude.udo`).

**Search engines.** `_config.yml` turns on two built-in GitHub Pages add-ons: `jekyll-seo-tag` (page titles, descriptions and Google profile data) and `jekyll-sitemap` (a list of your pages at /sitemap.xml for Google). To change how you appear in search results, edit `description` in `_config.yml`.
