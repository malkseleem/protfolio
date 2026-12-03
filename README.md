# Malk Seleem — UI/UX Portfolio

A one-page portfolio in HTML, CSS, and vanilla JavaScript.

Open `index.html` in a browser, or start a local server from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## What is already connected

- Hero portrait: `assets/images/malk-seleem-portrait.jpg`
- MEGA speaking photo: `assets/images/malk-mega-orientation.jpg`
- Email, LinkedIn, and WhatsApp (Egypt international link: `https://wa.me/201040580703`)

## Download CV

The button is a placeholder. It does not link to a missing file.

1. Save the PDF as `assets/cv/Malk-Seleem-CV.pdf`.
2. In `script.js`, set `cvAvailable` to `true`.

A CV named `malk alsayed CV.pdf` is on the Desktop. Copy that file into `assets/cv/` with the name above only if it is the CV you want to publish.

## Project screenshots

DAR and ARTY cards use labeled placeholders. Case studies open in a modal on this page.

To add a real preview, export a screenshot and place an image in the project card in `index.html`:

- `assets/projects/dar-cover.jpg`
- `assets/projects/arty-cover.jpg`

Use your own screens. Do not drop in unrelated stock images.

## Certificates

Each **View Certificate** button opens a preview modal. Original files are not in the folder yet, so the modal stays a placeholder and does not redraw the certificate.

Save the original PDF (or a photo of the original) at:

| Certificate | File |
| --- | --- |
| Introduction to Cybersecurity Awareness | `assets/certificates/hp-life-cybersecurity-awareness.pdf` |
| AI for Beginners | `assets/certificates/hp-life-ai-for-beginners.pdf` |
| Data Science & Analytics | `assets/certificates/hp-life-data-science-analytics.pdf` |
| Effective Leadership | `assets/certificates/hp-life-effective-leadership.pdf` |
| Effective Presentations | `assets/certificates/hp-life-effective-presentations.pdf` |
| Linux Red Hat Administration | `assets/certificates/nti-itida-linux-red-hat.pdf` |

Then, in `script.js`, change that file’s value in `CERTIFICATES` from `false` to `true`.

`.png`, `.jpg`, `.jpeg`, and `.webp` previews render as images. PDFs open in a frame inside the modal.

## Private feedback and the contact form

Submissions are not stored in HTML, JavaScript, or the browser. Visitors cannot read anyone else’s feedback. The page does not show testimonials from the form.

Both forms are inactive until you add endpoints in `script.js`:

```js
contactEndpoint: "https://formspree.io/f/yourContactId",
feedbackEndpoint: "https://formspree.io/f/yourFeedbackId"
```

Suggested setup with [Formspree](https://formspree.io):

1. Create **two** forms, both delivered only to `malkseleem3@gmail.com`.
2. Use one form for contact and one for private feedback.
3. Paste each form URL into the matching setting.
4. Leave the feedback results inside your email or Formspree inbox. Do not embed a public submissions page on this site.

Until those values are filled in, a valid submit shows a clear note that the message was **not** sent and was **not** saved. Email, LinkedIn, and WhatsApp stay available in the meantime.

The form endpoint can be seen by someone who inspects the page. That does not publish the messages. It only allows the form to send to the inbox you chose. Do not put email passwords, API secrets, or database credentials in these files.

## Files

- `index.html` — page structure and content
- `style.css` — visual system
- `script.js` — navigation, modals, forms, and the settings above
- `assets/` — portrait, MEGA photo, and folders for the CV, certificates, and project images
