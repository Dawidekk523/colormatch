# Changelog

## 2026-12-31 — Report links stay out of analytics

- The report token and the checkout id are cut from every address before an event leaves the browser, and again in the `/ev` proxy, which no longer passes on the Referer header. UTM parameters stay.
- The server-side purchase event no longer falls back to the report token as the visitor, or to the checkout id as the order.
- The receipt email says the link opens the report on any device, instead of calling it the only way back.

## 2026-12-31 — A way back to the report without the email

- The bought report asks the buyer to save its link, with "Copy link" and, on phones, the share sheet. The link still works when the receipt email never arrives.
- The browser that paid shows "Open your full report" above the photo test and on quiz results, in all five languages. Only the report's token is kept, on that device; a refunded or missing report is forgotten.
- `npm test` runs again, on Node's own test runner, and before every deploy.

## 2026-12-29 — Clearer signals for AI search

- `sitemap.xml` says when the pages last changed, from the same date as the pages themselves. Every page and `robots.txt` point to `llms.txt`.

## 2026-12-25 — New share card

- Links to the site show a new preview image with seasonal fabric swatches, described in its alt text. `npm run og:build` draws only the palette cards and leaves this one alone.

## 2026-12-25 — Keyboard, contrast and markup fixes

- The upload buttons show keyboard focus, the photo/quiz tabs on the localized pages work with the arrow keys, closing the photo tips returns focus to their button, and the quiz no longer takes focus when its page opens.
- The analysis steps are readable while they wait, and the current one stands out.
- The sitemap names an existing image for the "find my color palette" guide. The sitemap and the page markup share one date (`src/lib/page-dates.ts`), and guides say when they were first published. `llms.txt` lists every page.

## 2026-12-25 — Half the JavaScript on the first load

- Each page downloads only its own language, and the result, the photo analysis and the localized quiz arrive once the page has settled. The home page went from 158 KB of scripts to 84 KB.
- The bought report's styles load only on the report page, Polish pages ask for their letters early, and the pricing page no longer moves when it learns that checkout is open.

## 2026-12-25 — Tabs from before a deploy recover

A tab opened before a deploy could not load a section that starts working only when scrolled to, because its script file was gone. The page now reloads itself once for a missing script, and not at all when the visitor has already typed, picked a file or used a tool.

## 2026-12-24 — Lighter photos, same colors

- The sample faces and season portraits are shown as AVIF copies sized for the
  screen, with their color profiles kept. The analyzer still reads the original
  JPEGs, so sample results do not change.

## 2026-12-16 — Support address when a payment does not clear

- When `/result/` gives up waiting for the Polar webhook, the note now names
  `hello@getcolormatch.com` (the address receipts are sent from) as a mailto link.

## 2026-12-15 — Lookbook-first paywall at $4.99, analyzer on the palette pages

- `/result/?preview=1` now works only on a development server; on the live site it
  opened the paid report for free.
- The free result names the season, the undertone, the six best colors and two
  tips. The rest of the palette is shown locked and blurred, and the paywall leads
  with the visitor's subtype (the three candidates, none marked) and a worked AI
  lookbook example (`public/lookbook-example/`, generated pictures of a made-up
  person). The example charts are gone. A free 1080×1920 PNG of the six colors
  (`share_card_downloaded`) sits under the paywall; the HD card stays paid.
- The full report costs $4.99 (`src/lib/price.ts`, one constant for every page,
  llms files and JSON-LD). `checkout_started` and `upgrade_prompt_viewed` carry
  `price` and `variant: 'lookbook-v2'`; the variant rides through checkout metadata
  to the server-side `purchase` event.
- The four season and twelve subtype pages carry an embedded analyzer under the
  hero ("Check if … is your season — free photo analysis"); titles, H1s and meta
  are unchanged. New pages: `/deep-winter-vs-deep-autumn/`,
  `/cool-winter-vs-deep-winter/`, `/warm-autumn-vs-deep-autumn/` (shared layout in
  `SubtypeComparison.astro`, palettes from `pair()`) and `/alternatives/dressika/`
  (facts from its App Store and Google Play listings, 15 December 2026).
- No vertical accent bars beside headings any more (result, report, season cards).

## 2026-10-22 — Soft summer vs soft autumn, and "true summer" in the title

New page `/soft-summer-vs-soft-autumn/` answers the question in its first two
sentences and then sets the two muted palettes side by side: an eight-row table
(undertone, depth, saturation, metals, neutrals, best colours, borrowed shades,
colours to avoid), the ten wear shades of each palette, the six shades they share
and the four that tell them apart. Every shade is computed from `subtypePalette`,
so the comparison cannot drift from the palette pages, and the four daylight
checks quote the shades by name rather than by position. Both palette pages link
to it from "Where this sits"; the URL is in the sitemap and in both llms files.

`/cool-summer-color-palette/` now leads with "Cool Summer (True Summer) Color
Palette" in the title, the H1 and the og:title, and opens its questions with "is
true summer the same as cool summer". Page titles and headings across the site
use the US "color" spelling.

## 2026-10-21 — Comparison pages, and the site described for answer engines

Three new pages set colormatch against the tools that ChatGPT, Perplexity and
Google's AI answers name instead of it: "colormatch vs Colorwise", "Colorwise
alternatives" and "color-analysis.app alternatives". Each answers the question
in its first paragraph, carries the photo tool in the hero, and compares five
tools — colormatch, Colorwise.me, color-analysis.app, Tonebook and ColorMe — on
price, the free result, sign-up, where the photo goes, method and platforms.
Every value was checked on the tool's own site on 21 October 2026, the
color-analysis.app price by taking its quiz to the checkout ($1 for seven days,
then $29.99 every three months), and the pages say where Colorwise is the
better pick. They are linked from the app page and the footer.

The app page now states what colormatch gives in numbers (one of four seasons,
ten colours, four neutrals, five to avoid, $9.99 once) with an update date.
`/llms.txt` and `/llms-full.txt` describe the product, the palettes with hex
codes and the comparison in plain text, and robots.txt names the AI crawlers
(GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended
and others) explicitly.

The thesis is that on 20 October colormatch appeared in none of 18 AI answers
to the questions its users ask, while Colorwise.me appeared in six; answer
engines quote pages that state facts plainly and compare honestly.

## 2026-10-18 — The home page explains colour analysis, not just runs it

The home page now says what it is in the words people search for: the title is
"Color Analysis Online — Free Test From a Photo or Quiz" and the heading "Free
Color Analysis From a Photo". Below the finder it explains how a photo is read
(undertone, value and contrast, and how each is measured), shows a sample
result, lists the twelve seasons with links to every subtype and the seasonal
guide, and compares the free analysis with a session at a stylist — cost, time,
method and what you keep. The questions now answer what people ask about colour
analysis (accuracy, cost, photos, the twelve seasons). On a phone the hero uses
the same compact layout as the seasonal page, so the quiz link joins the upload
button on the first screen. Four guides link back to the home page as colour
analysis.

The thesis is that "color analysis" (60,500 searches a month in the US) wants a
test with a result and an explanation, and the home page had only the test.

## 2026-10-17 — The season finder on the seasonal page meets the fold

On a phone the seasonal colour analysis hero led with the intro and the four
palette strips, which pushed the finder — the photo upload and the quiz link —
below the first screen. The intro now keeps its opening sentence on a phone,
the strips wait for the two-column layout, and the quiz link sits above the
sample photos. The breadcrumb also keeps a strip of page between itself and the
hero's warm surface. Desktop is unchanged.

## 2026-10-17 — Find your season on the seasonal colour analysis page

The seasonal colour analysis page now opens with the same photo-or-quiz tool as
the home page, so a visitor can find their season right where they read about
it. The title and heading now say plainly what the page offers ("Seasonal Color
Analysis — Find Your Season Free"), and the page is linked from the main menu
and from the seasons section of the home page.

The thesis is that people searching "seasonal color analysis" mostly want to
know their own season, and the guide without a tool answered only half of that.

## 2026-10-07 — A guide to seasonal colour analysis

A new page explains seasonal colour analysis as a system: the three qualities
behind every season, the step from four seasons to twelve, all twelve subtypes
with their colours and every other name they go by (True Summer, Dark Autumn,
Clear Winter), and the three ways to find yours.

The thesis is that "seasonal color analysis" is searched tens of thousands of
times a month in the US with little competition, and the site had no page that
answered it — only the palettes themselves. The names people search under
differ from book to book, so one page that maps them all should send those
searches on to the right palette.

## 2026-10-07 — Unlock opens checkout straight from the result

The "Unlock the full report" button at the end of a free result now opens the
payment page directly. Before, it led to the pricing page, where the same
decision had to be made a second time with a second button.

The thesis is that the moment of wanting the report is at the end of the
result, and every extra page between that moment and payment loses people. The
pricing page stays for anyone who arrives there on their own.

## 2026-10-01 — Every subtype page is one click from anywhere

The footer now lists the twelve subtype palettes, and the search snippets
(titles and descriptions) were trimmed so Google shows them whole instead of
cutting them off. Guides are marked up as articles and the home page as a web
app.

The thesis is that Google barely shows the site yet because it has not found or
weighed most pages: the twelve subtype pages had three internal links each and
none from the home page. Linking them from every page, and giving every result a
snippet that fits, should get more of the 32 pages indexed and shown.

## 2026-09-19 — The sitemap answers at /sitemap.xml

The framework only ever writes `sitemap-index.xml`, so the conventional
`/sitemap.xml` address was a 404 and `robots.txt` sent crawlers to the
unconventional name. The index is now served at `/sitemap.xml` too, and robots
points there.

The thesis is that Search Console and Bing both accept whatever robots declares,
but the conventional path is what gets typed and submitted by hand; making it
work removes a needless step between the site and being indexed.

## 2026-09-16 — A lookbook in the paid report

The bought report can now make four pictures of the buyer wearing colours from
their own palette. It is the one thing on the site that sends a photograph
anywhere, so it asks: a photo chosen inside the report, a consent box agreed in
the same request, the image service used once, and only the pictures that come
back are kept — with a button that deletes them. The wording everywhere else is
now exact: the reading never uploads a photo; the lookbook does, and only if
asked.

The thesis is that a palette is abstract until it is on a person. Pictures of
the actual buyer in their actual colours are the strongest possible argument for
the season, and they are worth the one compromise the product makes — as long as
the compromise is stated in plain words at the moment it happens.

## 2026-09-16 — The paywall shows worked examples instead of a blur

The rail at the end of a free result now carries four uncovered cards from a
worked example — a cool, soft summer: the three measurements with their scores,
all four seasons ranked, four colours with their codes and measurements, and the
palette charted against the shades to avoid. Each is labelled Example, and the
line above says the figures belong to someone else.

The thesis is that a blurred chart proves only that something is hidden. Real
figures from a real example show what is actually being sold, and saying whose
they are keeps it honest.

## 2026-09-16 — The paywall rebuilt for the phone

The block that ends a free result is no longer a desktop column narrowed down:
a progress line reading "Part 5 of 13", one short heading, then a rail of three
covered cards you swipe — your meters, your four season scores, your palette —
each with a Locked chip, then seven one-line claims and a single full-width
button. On a wide screen the rail opens into three columns and the claims into
two.

The thesis is that the old version took three screens of scrolling to reach a
price, and nobody scrolls three screens to be sold to. It now takes one and a
bit, and the first thing seen is the shape of what is missing.

## 2026-09-16 — The paid part is shown, not described

The block at the end of a free result now draws the rest of the report from the
visitor's own reading — the three meters, the four season scores, the palette
rows — blurred, with a lock chip over it reading "Your figures are in here".
The figures themselves are replaced before anything is drawn. The bar that ends
a result stopped following the scroll, and the duplicate link to the four
seasons is gone.

The thesis is that a list of what you would get persuades nobody: the covered
shape of a chart says more in a second than a bullet does in a sentence, and it
is honest, because it is the reader's own result underneath.

## 2026-09-16 — A type scale for the phone it is read on

The whole type scale now starts smaller and steps up at 48rem instead of being
one desktop size everywhere: 16px body and a 30px heading on a phone, the old
19px and 56px from a tablet up, with tighter leading and shorter buttons to
match. Buttons that sit in a row on a wide screen become a full-width stack
below 30rem, so a label never wraps inside a pill.

The thesis is that most of this site is read on a phone, where the old scale
gave five or six words to a line and pushed the palette below the fold. Nothing
about the desktop layout changed.

## 2026-09-16 — Two buried pages reachable, and the site tuned for crawling

The interview and photoshoot pages were in the sitemap but linked from nowhere;
they are now in the footer. Every page asks for large image previews and full
snippets in search, the sitemap points at each palette's own share card, links
prefetch on hover, and static assets are cached for a year at the edge.

The thesis is that a page nothing links to is a page that barely exists, and
the rest is the cheap half of Core Web Vitals: the second page a visitor opens
should be instant.

## 2026-09-16 — Link previews, breadcrumbs and a 404 that leads somewhere

Every page now carries a share card: a generated 1200x630 image built from the
same palette data as the page itself, one per season and per subtype, plus a
brand card for everything else. Palette pages gained breadcrumbs, the search
result markup grew from FAQ-only to the organisation, the site, the page,
breadcrumbs, the free tool and the paid report, and a missing address now lands
on a page that offers the four palettes and both ways into the tool.

The thesis is that the site was invisible everywhere a link travels: shared to a
group chat or a feed, it showed a blank rectangle, and in search it gave Google
nothing to build a result out of beyond the title. None of this changes a page's
content; it changes what the rest of the internet sees of it.

## 2026-09-16 — The reading shows its working

Both the photo and the quiz now hand over the result through a short sequence
of named stages — opening the photo, finding skin and hair, measuring the three
axes, comparing with the four seasons, building the palette — with a bar and a
tick against each one as it passes. About four seconds, and the answer appears
at the end of it.

The thesis is that an answer that arrives instantly reads as a guess. The steps
are the ones the code really runs, so the wait explains the method instead of
filling time, and anyone who has asked for reduced motion gets the same list
without the animation.

## 2026-09-16 — The way out of a result is always on screen

The result now opens with a bar that sticks under the menu while you scroll it:
your season, what it was read from, and the button that starts again. The same
button used to sit at the very bottom, several screens down.

The thesis is that a result you cannot leave feels like a trap rather than an
answer — and a visitor who wants to try a second photo is exactly the visitor
worth keeping. The result still survives a refresh in the same tab; what changed
is that ending it is one visible click from anywhere in it.

## 2026-09-16 — Any photo is accepted, and the advice moved into a tutorial

The upload no longer refuses a file for its format or its size. Whatever the
browser can decode is read, shrunk on the device before anything is measured,
and the thumbnail kept afterwards is a compressed copy rather than the original.
The line about JPG, PNG and 10 MB is gone; in its place is a "What makes a good
photo?" dialog with six crops of real photographs — daylight against the same
face under a warm bulb, a plain wall, the face filling the frame, eyes and
hairline visible, no filters.

The thesis is that the old rules turned away people whose only problem was an
iPhone default, while saying nothing about the things that actually change the
answer. A file limit protects nothing here — the analysis only ever looks at a
200px copy — so the constraint was pure friction. Showing the real conditions,
with pictures, is worth more than a list of extensions.

## 2026-09-16 — The free result is now the first part of a paid report

The quiz and the photo result end in a block that says, with real counts, that
five of the twelve parts of the report have been read and what the other seven
hold. The paid page stopped being a printable card and became the full report:
the three measurements behind the season with numbers, the subtype out of the
twelve, a match score for all four seasons, the reading itself, every colour
with hex, RGB, lightness and intensity, the subtype's own ten shades including
the ones borrowed from the neighbouring season, a chart of the palette against
the shades to avoid, and shopping rules for metals, whites, denim, lip colour,
prints and hair. It exports as one picture, tall or wide, and prints.

The thesis is that nothing was being sold: the free result already gave the
season and the palette, and a printable version of what someone can already see
is not a reason to pay. A report is. Framing the free part as the opening of the
same report — rather than a different, lesser product — makes the paid part
legible without taking anything away from the free one, which stays free.

## 2026-09-16 — Three pages for the moments people actually ask about

Added pages on what to wear with grey hair, to an interview, and for a
photoshoot or headshot. Each one names real shades with codes and links back to
the free report, because the honest answer to all three questions starts with
"it depends which colours suit you".

The thesis is that these searches are the same product question wearing
different clothes, and answering them generically is what everyone else already
does. Grey hair changes contrast rather than undertone. An interview wants one
colour that suits the face rather than the navy everybody is told to wear. A
camera exaggerates both contrast and saturation, so a shade that is right in the
mirror can be too much on a sensor. The footer also grew into five columns, so
thirty-odd pages are reachable from anywhere rather than hidden behind a
five-link menu.

## 2026-09-16 — Pages for the two questions people actually type

Added `/color-analysis-app/` and `/what-colors-look-good-on-me/`. The first
answers what the tool is, with the upload panel in the hero and an honest
section on what a photograph cannot see that a consultant can. The second
answers the question directly in its first line and puts the seven-question quiz
under it.

The thesis is that both searches are asked by someone who wants an answer now,
not an explanation. Neither page holds anything back before the tool: the point
is that the visitor can finish what they came for on the page they landed on.
Two sibling phrases — "color season quiz" and "find my color season" — were
folded into the existing quiz and guide pages rather than given pages of their
own, because a second page for the same question would only compete with the
first.

## 2026-09-16 — Pages for skin tone and undertone

Added `/skin-tone-colors/` and a page for each undertone — warm, cool, neutral
and olive — with the shades that suit it, the shades to be careful with, and
three checks anyone can do at home by a window.

The thesis is that most advice about skin tone answers the wrong question. It
sorts people by how light or deep their skin is, when what decides whether a
colour works is which way the skin's colour leans. These pages separate the two
in as many words, treat a split test result as meaning neutral rather than as a
failed test, and treat olive as a cast that sits across the undertone question
rather than as a fifth undertone. Each one ends where it should: undertone
narrows four seasons to two, and the free report settles the rest.

## 2026-09-16 — The twelve sub-seasons, without inventing colours

Added a page for each of the twelve sub-seasons — light, warm and bright spring,
light, cool and soft summer, and so on — each with its own palette, the subtype
it is most often confused with and a daylight test to tell the two apart.
Alternative names ("true summer", "dark autumn", "clear winter") point at the
page for the same thing rather than competing with it.

The thesis is that a sub-season is not a separate palette but a season leaning
towards its neighbour, so each palette here is built from shades that already
exist on the site: seven from the parent, ranked by the quality the subtype is
named for, and three borrowed from the season it leans towards. The pages say
so outright. Inventing a hundred and forty-four new colours would have looked
more authoritative and meant less, and the free report still answers with one of
the four seasons, which is what a person actually needs to shop.

## 2026-09-16 — A page for each of the four palettes

Added `/spring-color-palette/`, `/summer-color-palette/`, `/autumn-color-palette/`
and `/winter-color-palette/`: the full palette with names and hex codes, how to
tell whether that season is yours, how to wear it, where it usually goes wrong,
and a FAQ. They link to each other and to the existing four-season reference.

The thesis comes from the keyword research: "<season> color palette" is the
largest and least contested search this product can answer, and a single page
covering all four seasons cannot rank for any of them. Each page is written
about a different confusion — summer against winter, autumn against spring,
winter against the advice to soften everything — so someone reading two of them
learns two things rather than the same thing twice.

## 2026-09-16 — The tool moves into the home hero

On a wide screen the home page now puts the photo upload, the four sample faces
and the link to the quiz beside the headline instead of below it. Previously a
desktop visitor saw only type above the fold and had to scroll before the
product appeared at all.

The thesis is the one remove.bg proves: on a free tool, the tool is the
argument. Someone who can see the upload button and four example faces without
scrolling understands what the site does in a second and can start immediately.
Nothing changes on a phone, where reading first and acting second is the right
order.

## 2026-09-16 — The palette card is actually buyable

Turned the paid plan from an honest placeholder into a working product. The
result a visitor computed is parked under a random token before checkout, the
token travels through Polar in the checkout metadata, and the paid-order webhook
uses it to unlock the card and email a link back to it.

The thesis is that an account is the wrong price to charge for a one-off
purchase: this audience will abandon a sign-up form, and a password is one more
thing to lose. The receipt email is the account — its link opens the card on any
device, including a phone held up in a shop. That does mean we now store a
season and the address Polar used for the receipt, so the privacy copy says so
instead of claiming nothing personal is ever kept. The photo is still read in
the browser and still never uploaded.

The card itself is what is being sold: one sheet with every colour named and
coded, and a checklist of things to actually look for in a shop. It is frozen at
the moment of purchase rather than read live from the site, because a card
bought in March should still be the card someone is holding in December. The
price on the pricing page is $9.99, matching the Polar product.

## 2026-09-15 — Real logo and favicons

Put the colormatch mark — a colour wheel around a garment on a hanger — in the
masthead and across every icon slot (favicon, Apple touch icon, web manifest),
replacing the placeholder square. The browser tab and the home-screen icon are
the first and last thing a returning visitor sees, and a generic square there
undercuts a product whose whole claim is an eye for colour. The theme colour
moves from blue to white to match the page.

## 2026-09-15 — Editorial visual pass and mobile menu

Reworked the interface to look like a fashion page rather than a generic tool:
serif display headings against the existing large, high-contrast body text, one
spacing and radius scale, flat surfaces and far more white space. The thesis is
that a colour-analysis product is bought on taste — a visitor who does not trust
the page's eye for colour will not trust its verdict about theirs — while the
70+ readability decisions stay untouched.

The drawn figures are gone. Seasons and the before/after slider now show
photographs with the season's colour draped over the clothing, the way a stylist
holds fabric under someone's chin, and the four sample inputs are real portraits
instead of clip art. Showing the effect on an actual face is the whole argument
for the product, and no illustration makes that case. The five nav links collapse
into a hamburger menu on phones so the header stops wrapping over two lines above
the fold.

## 2026-09-15 — First MVP of colormatch

Built the initial product: a free colour-analysis tool at getcolormatch.com that
gives a visitor their colour season, undertone, palette and colours to avoid,
from either a photo or a seven-question quiz.

The thesis is that existing colour analysis is either an expensive consultation
or a shallow quiz with no explanation. Offering a real palette for free, with no
sign-up and no upload, removes every reason to bounce — the photo is read in the
browser, so "is my photo safe" never becomes a question. Two routes in (photo and
quiz) exist because the photo route depends on a decent camera and good light,
which a large part of the audience does not have; the quiz uses things people can
check at home instead.

The interface is built for readers aged 70 and over, since that group buys
clothes deliberately and is badly served by small, low-contrast fashion sites.
Four search-intent pages cover the quiz, the photo route, the seasonal palettes
and the how-to question, each with its own copy and FAQ. A paid palette-card plan
is present as a working, honest interface that reports it is not open yet.
