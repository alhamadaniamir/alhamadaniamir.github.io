# Adding project media and certifications

The home page is `index.html`. Dedicated pages provide the full sections:
`about.html`, `research.html`, `projects.html`, `certifications.html`,
`education.html`, and `contact.html`. All pages are plain HTML, sharing `style.css` and
`script.js`, `profile-opening.js` for the homepage profile transition, and `theme.js`
for appearance preferences; no build step is needed.
The main navigation links to homepage sections; the top-right Menu opens the
dedicated pages. Research appears
directly below About me in the Menu and has an in-progress note with no entries yet.
The Portfolio wordmark returns to the home page.

The home-page About section introduces the engineering work. Personal interests
appear only on `about.html`: sports and fitness, time outdoors, music and family,
reading, and Islam. Edit that page when changing those details. Technical skills use
compact rows with category labels beside plain, comma-separated skill lists.
On narrow screens, each label sits above its list. All six categories and every
listed skill remain visible, without cards, borders, or slideshow controls.

Project overviews pair a short description, technical summary, and stack with a
labeled figure. On phones the lead figure sits between the description and the
full summary. The weighing-scale measurements appear on its lead dimension drawing.
Its two bench photos keep their original portrait proportions. Engineering notes
sit beside the pair on wide screens and below them on phones. Each photo has a
caption underneath, and visitors can open the gallery from the picture or its caption.
Featured project explanations, photos, and videos appear directly below each brief
on the homepage. The full archive keeps the expandable **Project details & media**
area, which works without JavaScript.
Project explanations use a two-column layout with clear headings on wider screens
and one column on phones. Body text, captions, technology lists, and repository
links use larger type and stronger contrast for readability.
Project videos loop while playing. On the homepage they start muted when visible
and pause when scrolled away. Controls remain available for sound and playback.
The four featured projects include a dimension drawing, 13 photos and screenshots,
and six videos. Project images open in a gallery viewer.
Archive videos have native playback controls and poster previews; they remain click-to-play.
The robotic arm leads with the kinematics demo. Its original sequential-motion
test and both bench photos appear in the gallery.
Supporting media use two columns on phones and up to three on wide screens.
Videos stay within one column, with a maximum height of 248 pixels on desktop
and 160 pixels on phones. The whole frame remains visible.
Ballclub shows four screenshots initially on both the homepage and project archive.
**Show 3 more screenshots** reveals the remaining images; **Show fewer screenshots**
is available at both the top and bottom of that group. The native disclosure works
without JavaScript. `gallery-preview.js` adds a brief close fade and returns to the
disclosure without scrolling through the full project. All seven screenshots stay
available when browsing Ballclub in the image viewer.
The Barbershop entry uses the same four-preview pattern, with **Show 6 more
screenshots** revealing the rest of its ten interface screenshots from
`assets/projects/barbershop/`. All ten remain available in the image viewer.
The portfolio entry uses a screenshot of the About page.

On the full projects page, the IoT weighing scale's **Engineering decision**
section explains the existing server-held Gemini key, the benefit of keeping it
off the camera, and the availability trade-off of using an external API service.

With JavaScript enabled, a **Collapse project** button stays at the bottom-right
of the reading area while a project is expanded. It pauses videos and returns
you to the project summary with a brief transition. Reduced-motion preferences
disable the animation. The original summary remains usable without JavaScript.

## Project and certificate previews

Select a project image or certificate thumbnail to open a viewer over the page.
Project photos are grouped by project; certificates are grouped by their collection.
Use the arrows or Left/Right keys to browse. **Zoom in** enlarges an image for
scrolling or dragging, and **Fit image** returns to the complete image. A focused
zoomed image uses arrow keys to pan. **Close**, Escape, or selecting the dimmed
background returns to the original thumbnail without losing the reading position.

The viewer uses a quiet dark backdrop, an unframed image, small icon controls, and
a short caption in either site theme. It supports keyboard navigation and respects
reduced motion. Background videos pause while it is open. **Open original** opens
the source image, while **Open PDF** retains access to original certificates.
The separate certificate and verification links keep their existing destinations.
Without JavaScript, thumbnails still open their original files in a new tab.
Certificate and seminar previews use a fixed, compact height with the entire
image contained inside it. Spacing is tighter in both the homepage slideshow
and the static certificate archive; titles, issuers, dates, descriptions, and
credential links remain available.

Phone previews use two compact columns for both photos and videos. Full images fit
inside the viewer without cropping; zoomed images retain their proportions and
adjust to browser zoom or window resizing. Scrollbar tracks are hidden while
wheel, touch, and keyboard scrolling remain available.

`media-viewer.js` enhances existing image links on the homepage, projects, and
certifications pages. New images using the same markup join their gallery
automatically. Hovering or focusing project images gently enlarges the preview;
certificate cards gain a small lift and green border. Reduced motion keeps the
color/focus feedback without movement.

## Light and dark themes

The sun/moon **Dark theme** button sits beside Menu in the header on every page.
It stays available while scrolling, with a 44-pixel target for touch and a visible
keyboard focus ring. The moon switches to dark colors; the sun returns to light.
Light is the default. A visitor's choice is saved in their browser and shared
across the portfolio pages; switching still works if browser storage is blocked.
The loading screen follows the saved choice, while printed pages use light colors.
Switching to dark mode sweeps the new palette down the page over 560 milliseconds.
Switching back to light mode sweeps it upward. Browsers without snapshot transition
support blend the background, text, and border colors over 500 milliseconds.
Visitors who prefer reduced motion get an immediate change.

`theme.js` handles the switch. A small inline script in each HTML head reads the
saved choice before the page appears. Theme colors are in `style.css`; keep the
matching critical loading-screen colors in each HTML head consistent when changing
the palette. The site uses light colors and hides the switch without JavaScript.

## Page, Menu, and scroll transitions

The first direct homepage visit in a browser tab opens with **Portfolio** and
“Think deeper. Build with purpose.” on the dark theme's deep green background (#151d19), using the
existing serif type in italic. A fine line expands beneath the title. After 1.8 seconds,
the word zooms toward the viewer, centering on its final “o”. The entire word
uses the same soft green (#9ecdb2) throughout. Only the inner opening of the
final “o” is filled with the portfolio's ivory (#fcfaf5) from the start,
aligned with the italic letter. The inner outline is traced from the rendered
font and shared by the white fill and the expanding opening. The fill sits
behind the green letter so its stroke stays intact. This center blends into the
homepage as the word grows, as though passing through it. The zoom lasts
1.2 seconds and recalculates its position and scale if the viewport resizes.
Browsers without CSS masks use a soft dissolve. The profile and homepage copy
softly rise six pixels over 900 milliseconds with 60-millisecond steps, beginning
as the opening grows. The entire greeting lasts about three seconds;
**Skip intro** or Escape opens the page immediately.

The greeting is remembered with the session key `portfolio-welcome-seen` and
does not repeat on refresh, internal navigation, history navigation, or section
links. Reduced motion bypasses it. To preview it again, open the homepage directly
in a fresh tab, or clear that session key before a new direct navigation. Its
critical styles and logic live in `index.html` alongside the loading screen so
they can appear even when the external stylesheet is slow.

The top section bookmarks use a soft green active background and a short centered
underline. Their targets remain homepage sections; the separate menu opens detail
pages. Bookmark links wrap as needed on narrow screens and retain keyboard focus
indicators and 44-pixel touch targets.

Links between portfolio pages navigate immediately. Browsers supporting
cross-document view transitions blend the outgoing and incoming pages over about
six-tenths of a second with a small vertical movement; the header keeps its position.
Other browsers fade the arriving main content in over 580 milliseconds with a
ten-pixel rise, once its layout is ready. The welcome takes precedence on a fresh
homepage visit. The page effects are separate from the circular theme transition.

The Menu opens over 420 milliseconds, with its links following in small staggered
steps. Closing it takes 140 milliseconds; selecting a destination navigates
immediately. Escape closes the panel and returns focus to Menu. Section bookmarks,
external links, résumé links, and new-tab actions retain their normal behavior.
Reduced motion bypasses these effects. Header bookmark styling and responsive
wrapping are unchanged.

The homepage introduces offscreen sections with a small fade and upward movement.
Headings lead their supporting copy, followed by cards and project media as visitors
reach them. Small six-to-eight-pixel movements take 760–800 milliseconds, with
90-millisecond steps capped at a 270-millisecond delay. Each group animates once
per page visit, and the initial viewport stays immediately readable. Registration
waits for the styled layout and welcome to finish, without waiting for photos or
videos to download. The welcome replaces the normal page arrival effect when shown.

After the welcome, the homepage opens on a full-screen profile introduction,
with the top navigation hidden and a compact View Resume link to the right of
the social links. It opens the PDF in a new tab. The full label remains visible
at every screen size; its PDF badge is hidden on smaller screens. One downward
wheel action, upward swipe, or Page Down starts a one-second transition: the portrait
moves into the sidebar, while the two heading lines and About paragraphs arrive
alternately from the left and right and settle into place. The portrait has a soft
green halo and a slight lift on hover, with no increase in glow intensity. Navigation
fades in during the move, and normal page scrolling resumes on arrival. The animation
uses its own progress instead of moving the document on each frame. The introductory
text fades out before the portfolio text appears; its font size, width, and line breaks stay fixed
throughout the motion. Scrolling up past About plays the return animation to the
full-screen introduction automatically. The sidebar portrait and the homepage
footer’s **Back to top** link also take readers directly to the introduction.
Within the same tab, `portfolio-profile-welcome-seen`
starts return visits in the portfolio. Section bookmarks open their sections
directly, and `#top` opens the introduction. Reduced-motion preferences and
short viewports use ordinary scrolling between the introduction and the portfolio.

The sidebar displays an **Open to work** badge beneath the Computer Engineering Student role and
highlights the résumé link across the full sidebar width beneath LinkedIn. The
dropdown menus contain the portfolio pages; the résumé is available from the
welcome screen and sidebar.

The top bookmarks scroll to their sections and replay a gentle fade on every
click, including repeated visits. Scrolling takes about half a second; the fade
finishes the roughly one-second sequence without moving the title. Automatic
scroll entrances pause during this sequence so they cannot restart a heading.
Ordinary scrolling moves each content group once, without separate nested title
motion or blur. Heading hover effects use color and an underline. Manual scrolling
or keyboard movement cancels navigation motion; reduced-motion preferences make
section changes immediate.
Full-page links record their destination for a reliable one-second arrival even
when the browser omits referrer details.

`script.js` uses the browser's intersection observer and animation APIs. Content
stays visible without JavaScript or animation support. Reduced-motion preferences,
keyboard focus, and printing bypass the effects so content stays accessible.

## Loading screen

The loading indicator appears only if the page layout is not ready after
600 milliseconds. It uses a compact Portfolio wordmark, a thin green line, and
a small loading label. It fades away as soon as the stylesheet and document are
ready; photos and videos can finish loading while visitors read the page.
Visitors can select **Continue** or press Escape to dismiss it. An eight-second
fallback releases the page if a file stalls. Reduced-motion preferences disable
the moving line and exit fade; the page also works without JavaScript.

On a first homepage visit, the welcome occupies this same loading surface. If
preparation takes longer, a small status message appears below the name; the page
opens once its document and stylesheet are ready. A second loading screen is not
shown after the greeting. Skip, Escape, and the same eight-second fallback still
release the page, and media never extends the welcome.

Its styles and script stay near the top of each HTML page so the screen can appear
while `style.css` is still loading. Keep the stylesheet's `id="site-styles"`
and the accompanying `noscript` fallback when editing this area. The stylesheet
initially uses `media="all"` so page transitions capture the complete styled layout.
If it is still downloading when the loader appears, the loader temporarily changes
it to `media="print"` to allow the inline indicator to render, then restores `all`
when loading completes. Each HTML head also opts into page transitions and registers
the arrival handler before the first paint. This screen
covers initial loading; future photos and videos load within their project
areas using the settings below.

## Included project documentation

| Project folder | Photos / screenshots | Videos |
| --- | ---: | ---: |
| `assets/projects/vision-scale/` | 2 | 3 |
| `assets/projects/fruityvens/` | 2 | 1 |
| `assets/projects/robotic-arm/` | 2 | 2 |
| `assets/projects/ballclub/` | 7 | 0 |

Original files are in `Documents/ProjectDocumentations`. Web videos use H.264/AAC
MP4 with faststart and total about 32 MB. Video loads start when playback is
requested. Image previews use lazy loading.

The ending home-page sections are **Certifications & Seminars → Education →
Let’s Connect**. Education contains the academic history; technical skills appear
directly after About on the home page.
The complete certificate collection is linked from the certification section.

## Project photos

1. Create `assets/projects/` and put your image there. Use a short filename without
   spaces, for example `fruityvens-scale.webp`.
2. Find the project in `projects.html`. Featured projects also appear in
   `index.html`; update both copies. The research scale is `id="vision-scale"`,
   and the separate companion app is `id="fruityvens"`. Other featured IDs are
   `robotic-arm` and `ballclub`.
3. Inside its `.project-media` area, duplicate or replace an entire photo
   `<figure class="media-item">…</figure>` with this example. Update the filename,
   image description, caption, and dimensions to match your actual image.

```html
<figure class="media-item">
  <img
    class="project-image"
    src="assets/projects/fruityvens-scale.webp"
    alt="Describe what your photo actually shows"
    width="1600"
    height="1000"
    loading="lazy"
    decoding="async">
  <figcaption>
    <span class="media-type">PHOTO</span>
    Your caption about the build or result
  </figcaption>
</figure>
```

Diagrams and screenshots fit inside their frames. Selected photos use a tighter
thumbnail crop around the subject, with the original available in the viewer.
For the full-size link used by
the current galleries, wrap the image in
`<a class="media-image-link" href="THE_SAME_IMAGE_PATH" target="_blank" rel="noopener noreferrer">`.
Duplicate a complete figure to add more images. Project figures share a compact
two-column grid; visitors can use the image viewer to inspect finer details.

## Project videos

Put your video in the appropriate `assets/projects/PROJECT/` folder, then duplicate or replace a video figure
with the following. Change both file paths and the caption to match your video.

```html
<figure class="media-item">
  <video class="project-video" controls playsinline preload="none">
    <source src="assets/projects/fruityvens-demo.mp4" type="video/mp4">
    Your browser does not support this video.
    <a href="assets/projects/fruityvens-demo.mp4">Open the video file</a>.
  </video>
  <figcaption>
    <span class="media-type">VIDEO</span>
    Your caption explaining what the demonstration shows
  </figcaption>
</figure>
```

`controls` lets visitors choose when to play. `preload="none"` avoids downloading
the video itself during the initial page load. Keep videos short and compressed
so they remain practical on mobile connections.

To display a still image before playback, add
`poster="assets/projects/fruityvens-demo-poster.webp"` to `<video>` **after adding
that image file**. For spoken content, provide captions by adding this after
`<source>` once you have created the matching WebVTT file:

```html
<track kind="captions" src="assets/projects/fruityvens-demo-en.vtt"
       srclang="en" label="English" default>
```

A short explanation of silent demonstrations can go in the caption. A longer
text explanation or transcript can follow the figure, so visitors can understand
the result without watching the video.

## Certifications

The home page shows four selected certificates and seminar records in a continuously moving row.
These include Google and Cisco cybersecurity, ISC2 CC training, and cloud security.
Cards gently grow as they reach the center, then return to their normal size.
Clicking the strip pauses or resumes it; opening a certificate leaves it paused.
Keyboard focus also pauses movement. Visitors can browse with the arrows or
swipe on a phone. With the strip focused, Space or Enter pauses or resumes it. Hovering does not pause the row.
With reduced motion enabled, it stays still without scaling and can be browsed manually.
The complete set of certificates and participation records remains a card grid
in `certifications.html`, including expandable ISC2 domain and assessment
certificates. A preview opens the certificate viewer, and the original PDF is
available in a new tab. The supplied files are in `assets/certifications/`.

1. Add the new original PDF and a JPEG or WebP preview to `assets/certifications/`.
2. Duplicate an existing `.certificate-card` in the appropriate section of
   `certifications.html`. Update the title, issuer, date, image, and PDF links.
3. Set the status to what the document establishes, such as **Course completion**,
   **Professional certificate**, or **Webinar participation**. Add a verification
   link only when one exists.
4. If you also feature that credential on the home page, update `index.html` too.

The following is a reusable card template:

```html
<article class="certificate-card">
  <a class="certificate-preview"
     href="assets/certifications/your-certificate.pdf"
     target="_blank" rel="noopener noreferrer"
     aria-label="Open EXACT CERTIFICATE TITLE in a new tab">
    <img src="assets/certifications/your-certificate.webp"
         alt="EXACT CERTIFICATE TITLE issued to Amir Al Hamadani by ISSUER"
         width="1200" height="900" loading="lazy" decoding="async">
  </a>
  <div class="certificate-info">
    <p class="certificate-status">COURSE COMPLETION</p>
    <h3>EXACT CERTIFICATE TITLE</h3>
    <p class="certificate-issuer">ISSUING ORGANIZATION</p>
    <p class="certificate-date">Issued MONTH YEAR</p>
    <p class="certificate-description">A brief description of what you learned.</p>
    <a class="certificate-link" href="REPLACE_WITH_VERIFICATION_URL"
       target="_blank" rel="noopener noreferrer">
      Verify credential <span aria-hidden="true">↗</span>
    </a>
  </div>
</article>
```

Duplicate a complete article to add more credentials. If there is no verification
URL, omit the `certificate-link` element. If there is no PDF, link the preview to
the certificate image instead. Set image width and height to the actual file
dimensions; the layout displays the full image without cropping.

After editing, preview the page locally and open each project disclosure. Check
that your photos display, videos play with sound/captions as appropriate, and
certificate links reach the intended documents. Commit and push when ready to
publish; these local changes do not update the live site automatically.

## Profile, navigation, and résumé

- Replace `assets/profile.jpg` to update the portrait. The homepage profile uses
  `.profile-photo`; its framing is set by `object-fit` and `object-position`.
- The green mask in `assets/favicon.svg` is the browser-tab icon. The header and
  loading screen use the Portfolio wordmark without a logo.
- The header and menu appear in all seven HTML files. Make matching edits in
  each file when adding a page. `script.js` handles closing the native menu.
  Section bookmarks move to a second row on narrow or zoomed screens, and the
  measured header height keeps section headings clear of the sticky navigation.
- Edit your Word résumé, export it to PDF, and replace
  `assets/AlHamadani'sResume.pdf`. Website text is edited separately.
  If your browser still shows an older PDF, refresh its tab or open it with a
  version query such as `?v=2026-09-11`.

## Preview and publish

From the portfolio directory, run `python3 -m http.server 4173`, then open
`http://localhost:4173`. Check the home page and each detail page through the Menu,
along with certificate and résumé links, before committing. Changes remain local
until you push.
