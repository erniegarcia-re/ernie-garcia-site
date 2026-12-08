# Ernie Garcia Bernal - Personal Website

One-page website for Ernie Garcia Bernal, commercial real estate advisor with Bennett Williams Commercial in Lancaster County, PA.

Plain HTML, CSS and JavaScript. No build step, no frameworks, nothing to install. Hosted free on GitHub Pages.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page itself (all text, sections, contact info) |
| `styles.css` | Colors, fonts and layout |
| `listings.js` | **Your listings.** The only file you need to edit to add, change or remove listings |
| `main.js` | Turns `listings.js` into cards on the page. No need to edit |
| `assets/` | Logo, headshot, social-share image and listing photos |

All edits below can be made right on github.com: open the file, click the pencil icon (Edit), make your change, then click **Commit changes**. The live site updates in about a minute.

## Editing listings (`listings.js`)

Open `listings.js`. The comment block at the top explains everything. In short, each listing looks like this:

```js
{
  address: "100 Example Ave",
  city: "Lancaster, PA",
  photo: "assets/listings/100-example-ave.jpg",
  size: "4,800 SF",
  price: "$14/SF/yr NNN",
  status: "For Lease",
  link: "https://www.example.com/flyer.pdf",
  listedWith: ""
},
```

- **Add:** copy a block like the one above, paste it inside the `[ ... ]` brackets, and fill in the values. Keep the quote marks and the comma after the closing `}`.
- **Edit:** change the text between the quote marks.
- **Remove:** delete the whole block from `{` to `},`.
- **No listings:** leave `const LISTINGS = [];` and the site shows "Listings coming soon."
- **listedWith:** leave it `""` on your own listings. For a listing shared with a colleague, put their name (for example `"Tom"` or `"Josh"`) and the card shows "Listed with Tom".
- **link:** a full web address starting with `https://`, or `""` to hide the "View details" link.

The two listings that come with the site (123 Sample Street and 456 Example Avenue) are fake samples. Overwrite or delete them.

### Adding a listing photo

1. On github.com, open the `assets/listings` folder.
2. Click **Add file > Upload files**, drag in your photo, and click **Commit changes**.
3. In `listings.js`, set `photo` to `"assets/listings/your-file-name.jpg"` (spelling and capital letters must match exactly).

Tip: landscape photos around 1200 x 750 pixels, saved as JPG under 300 KB, load fastest.

## Replacing the headshot and logo (`assets` folder)

The site uses these exact file names:

- `assets/headshot.jpg` - your headshot (square works best, at least 600 x 600 pixels)
- `assets/logo.png` - the Bennett Williams Commercial logo (a wide logo, transparent background if you have one)
- `assets/og-image.jpg` - the preview image shown when the link is shared on social media or by text (1200 x 630 pixels)

To replace one: rename your file to the exact name above, then on github.com open the `assets` folder, click **Add file > Upload files**, drag it in, and click **Commit changes**. Uploading a file with the same name replaces the old one.

If your logo is a `.jpg` or `.svg` instead of `.png`, either convert it, or upload it and change `assets/logo.png` in `index.html` to the new file name.

## Turning on the contact form (Formspree)

1. Create a free account at https://formspree.io and create a new form using egarcia@bennettwilliams.com.
2. Formspree gives each form an endpoint. This site's form uses `https://formspree.io/f/xbgylbdv`.
3. That endpoint is already set as the form's `action` in `index.html`. If you ever create a new Formspree form, replace `xbgylbdv` there with the new form's ID.
4. Commit, then send yourself a test message from the live site. Formspree asks you to confirm the first submission by email.

## Editing the About text

The About paragraphs are in `index.html`, in the section that starts with `<section class="section" id="about">`. Change the text between the `<p>` and `</p>` tags.

## Publishing free on GitHub Pages

1. Make sure the site files (`index.html`, etc.) are on the `main` branch.
2. On github.com, open this repository and click **Settings**.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
6. Wait 1-2 minutes and refresh the Pages settings screen. It shows "Your site is live at ..." with the link.

The site address will be:

**https://erniegarcia-re.github.io/ernie-garcia-site/**

Every time you commit a change to `main`, the live site updates automatically within a minute or two.

Note: the repository must be public for free GitHub Pages (private repositories need a paid GitHub plan).

### Optional: a custom domain

If you buy a domain (for example erniegarciabernal.com), enter it under **Settings > Pages > Custom domain** and follow GitHub's instructions for the DNS records. Then update the `https://erniegarcia-re.github.io/ernie-garcia-site/` addresses in the `<head>` of `index.html` to your new domain.

## Privacy reminder

This repository is public. Do not commit client names, deal terms, or any private documents. Only add information that is already meant to be public, such as marketed listings.
