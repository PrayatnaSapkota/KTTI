# Kathmandu Technical Training Institute — Simple Static Website

This website uses ordinary HTML, CSS, and JavaScript. It does not need React, Node.js, npm, a database, or a build command.

## Files

- `index.html` — main home page
- `announcements.html` — edit this file when you have a new announcement
- `gallery.html` — edit this file when you have a new photo
- `style.css` — dark website design
- `site.js` — menu, enrollment popup, and EmailJS form controls
- `assets/` — favicon, local EmailJS library, and your future gallery photos

## Add an announcement

Open `announcements.html`. Find:

```html
<!-- Add new announcement cards here. Newest cards should go first. -->
```

Paste this after that comment and change the text:

```html
<article class="card announcement-card">
  <span class="announcement-date">06 August 2026</span>
  <h2>New announcement title</h2>
  <p>Write your announcement here.</p>
</article>
```

If you add an announcement, delete or keep the “No announcements at this time” card below it as you prefer.

## Add a gallery photo

1. Create an `assets/gallery/` folder.
2. Put your photo inside it, for example `workshop-1.jpg`.
3. Open `gallery.html`.
4. Find:

```html
<!-- Add gallery figures here. -->
```

Paste this after that comment:

```html
<figure class="gallery-item">
  <img src="assets/gallery/workshop-1.jpg" alt="Students during a workshop" />
  <figcaption>Students during a workshop</figcaption>
</figure>
```

## Connect the enrollment form with EmailJS

The original KTTI website used EmailJS. This static version uses the same method and the same template field names:

```text
from_name
reply_to
phone
course
message
```

1. Open your EmailJS dashboard.
2. Copy your **Service ID**, **Template ID**, and **Public Key**.
3. Open `site.js` and replace these three values if you ever create a different EmailJS service or template:

```js
const EMAILJS_SERVICE_ID = "service_fsri808";
const EMAILJS_TEMPLATE_ID = "template_8fslobp";
const EMAILJS_PUBLIC_KEY = "moobRUsxpk3LX9Mjc";
```

4. In your EmailJS template, use variables such as `{{from_name}}`, `{{reply_to}}`, `{{phone}}`, `{{course}}`, and `{{message}}`.

The EmailJS browser library is included locally at `assets/vendor/email.min.js`, so the form does not depend on a third-party CDN loading. The “Enroll Now” button opens correctly on every page, and the form sends directly through EmailJS.

## Upload to GitHub

Upload the files inside this folder directly into the root of your GitHub repository. Make sure `index.html` is directly in the repository root.

## Publish with Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages**.
2. Choose **Connect to Git** and select the GitHub repository.
3. Settings:
   - **Framework preset:** None
   - **Build command:** leave empty
   - **Build output directory:** `/`
4. Deploy.
