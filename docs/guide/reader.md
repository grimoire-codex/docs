# Reader

Grimoire renders PDF pages server-side as WebP images, keeping the viewer fast on mobile without loading large files into the browser.

## Features

- **Page-by-page navigation**: swipe or use arrow keys
- **Zoom up to 800%**: toolbar buttons, `+`/`-`/`0`, Ctrl + scroll, or pinch on mobile. Past about 200% the part of the page you are looking at sharpens a moment after you stop moving, so small print stays crisp
- **Zoom carries across pages**: turn the page while zoomed and you stay zoomed, in the same column, at the top of the next page (or the bottom of the previous one). A new book, a switch between Page and Spread, or the reset button returns to 100%
- **Spread mode**: display two pages side-by-side (even/odd offset toggle). **Join pages**, under Spread in the **⋮** menu (or the **Join pages** button in the PDF map viewer), draws the two pages as one image with no gap between them - the way a map or illustration printed across both pages looks in the book. It is remembered per book and per map
- **Table of contents**: jump directly to any chapter
- **Bookmarks**: save page bookmarks or text-selection highlights, with inline highlight overlay
- **PDF view**: pick **PDF** in the **⋮** menu to read the file itself rather than rendered pages. On a computer this is the browser's built-in PDF viewer. Phones and tablets can't show a PDF that way, so there Grimoire opens its own - see below
- **Download**: download the original PDF file
- **Export pages & cut-outs**: save chosen pages, or areas cut out of them, as their own files - see below

## PDF view on phones and tablets

On a phone or tablet, PDF view opens Grimoire's built-in PDF viewer. The whole book scrolls as one continuous column, text can be selected and copied, and links inside the PDF work.

- **Zoom**: pinch, or use the **−** / **+** buttons. The **↔** button fits the page to the width of the screen again
- **Pages**: the page box, contents and bookmarks follow along as you scroll, and jumping to a page scrolls the viewer there
- **Annotate**: pick **Highlight**, **Add text** or **Draw**, then mark up the page. **Read** puts the pen down again
- **Save a copy**: appears once you have annotated something, and downloads the PDF with your annotations written into it. Annotations are not stored in Grimoire - Grimoire asks before you leave the book or switch view with annotations you have not saved

Phones have no room for **Spread**, so the **⋮** menu offers **Page** and **PDF** there.

## Keeping the screen on

A book left open on a phone or tablet at the table goes dark and locks after a while. Turn on **Settings → Preferences → Reader → Keep the screen awake**, or **Keep screen awake** in the reader's **⋮** menu, and the screen stays on while a book, a [character sheet](./characters) or a campaign note is open. It switches off again when you leave, and the choice is saved in that browser.

Browsers only allow this on a secure address: Grimoire served over HTTPS, or opened on `localhost`. On a plain `http://` address on your home network the setting is greyed out, and the menu item isn't shown. A phone in battery saver may refuse it too, and then the screen locks as usual.

## Exporting pages and cut-outs

Open **⋮ → Export pages & cut-outs** (or press `e`). PDF maps have the same **Export** button in the map viewer. The panel has two tabs.

### Whole pages

Type the pages you want - `12-15, 20` - or tap a shortcut: **This page**, **This spread**, the table-of-contents **Section** you are in (handy for a character sheet at the back of a book), or **All**.

- **PDF** keeps the text selectable and prints at full quality.
- **PNG**, **JPEG** and **WebP** save one image per page at the resolution you choose (Screen 96 dpi, Standard 150 dpi, Print 300 dpi). The panel shows the pixel size you will get. One image export takes up to 100 pages and 250 megapixels in all - about 28 pages at Print, or 100 at Standard. For more, save as PDF or export in parts.
- **Join facing pages into one image** turns a map printed across a spread into a single picture, paired the same way the reader pairs spreads.

### Cut out

Switch to **Cut out** and the page becomes a drawing surface. Pick **Rectangle**, **Square** or **Circle** and drag over a map, a table or a token; hold Shift to keep a rectangle square. In spread mode you can draw across both pages.

**Find shapes on this page** outlines every separate picture on the page - each token on a token sheet, round or square, even when the tokens touch. It reads the PDF's structure first and, for a sheet saved as one flat picture, the pixels against the page's plain background. Remove any you do not want; on a page with no plain background (a full-page illustration), draw them by hand.

Every cut-out becomes its own file, named after the book and page unless you type a name. Round cut-outs have transparent corners in PNG and WebP. With a cut-out selected, the arrow keys move it, Alt and the arrow keys resize it, and Delete removes it.

One file downloads as itself; several download as a zip.

### Saving into the library

Admins on a writable library also get **Save to library**, which writes the files into a library folder - beside the original, or into Tokens or Maps - instead of downloading them. Existing files are never overwritten, and Grimoire scans the folder straight away so the new files show up in the library. Tokens only accept images, so a PDF export has to go to Books or Maps.

## Performance

PDF pages are rendered as WebP images at up to 3000px wide. Rendered pages are cached aggressively (`Cache-Control: max-age=31536000, immutable`) so repeat visits are instant.

For large libraries or multi-user setups, add a [Valkey page cache](/deployment/docker-compose#with-valkey-cache) to keep rendered pages in memory rather than disk.
