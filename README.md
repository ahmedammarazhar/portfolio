# Ahmed Ammar Azhar: portfolio

A plain HTML, CSS and JavaScript site for GitHub Pages. There is nothing to install or build.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | Home page, with every main section |
| `projects/` | One page per major project |
| `media/` | Photos and videos, one folder per project |
| `assets/` | Colours and layout (`style.css`), menu and photo viewer (`site.js`), fonts, Ajrak patterns |
| `_templates/project.html` | Copy this to start a project page. GitHub Pages does not publish it. |

## Change some text

Open the file on GitHub, press the pencil icon, edit, then press **Commit changes**. The live site updates in a few minutes.

## Add a photo

1. Resize it to about 1400 pixels wide and save it as `.jpg` or `.webp`, ideally under 300 KB. Use lowercase names with hyphens, such as `arm-gripper.jpg`.
2. Upload it to the right folder in `media/`.
3. Copy this into the page, inside a `<div class="shots c2">` block:

```html
<figure>
  <a class="zoom" href="../media/robotic-arm/arm-gripper.jpg"><img src="../media/robotic-arm/arm-gripper.jpg" alt="What the photo shows" loading="lazy"></a>
  <figcaption>Your caption</figcaption>
</figure>
```

In `index.html`, leave out the `../` at the start of both paths.

To replace a photo that is already on the site, note that most have two files, such as `arm-assembled.webp` and `arm-assembled-small.webp`. Replace both and keep the names.

## Add a video

Use an `.mp4`, ideally under 10 MB (GitHub refuses files over 100 MB, and 25 MB through the website). For longer videos, upload to YouTube as unlisted and link to it.

## Add a project

1. Copy `_templates/project.html` to `projects/your-project.html` and fill it in.
2. Make a `media/your-project/` folder for its files.
3. In `index.html`, copy one of the blocks marked `PROJECT` and point its link to the new page.

Small projects, activities and awards need no page. Look for the `ADD` comments in `index.html`.

## Connect a custom domain

1. In the repository, open **Settings**, then **Pages**, and enter the domain under **Custom domain**. GitHub adds a file called `CNAME`. Keep it.
2. Add the DNS records GitHub asks for at the company where you bought the domain.
3. When the check passes, tick **Enforce HTTPS**.
4. In `index.html`, update the addresses under the `CUSTOM DOMAIN` comment. All other links keep working as they are.
