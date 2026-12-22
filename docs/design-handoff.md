# Emma in Eden design handoff

The approved look is in `design/pages.html`. Open it in a browser to see every page at desktop and phone size. If this document and that file disagree, the file wins.

The feel is a links page crossed with a ShopMy page. It should look like someone's favourites, so there are no shop buttons, filters, prices or product grids with borders.

## Pages

| Page | Address | Heading | Heading color |
|---|---|---|---|
| Links (landing) | `/` | shop my videos | Pomegranate |
| Shop videos | `/videos` | shop my videos | Teal |
| One video | `/videos/[video-name]` | the video's title | Pomegranate |
| Shop all | `/shop` | shop all | Dark green |
| Affiliate disclosure | `/disclosure` | affiliate disclosure | Not designed yet |
| Page not found | any broken link | see `site-copy.md` | Not designed yet |

## Colors

From Sanzo Wada combination 271.

| Token | Hex | Used for |
|---|---|---|
| `--white` | `#ffffff` | Every page background |
| `--dark-green` | `#112f2c` | Body text, links, the shop all heading |
| `--light-green` | `#96d1aa` | Thin lines, circles behind products |
| `--pomegranate` | `#b71f57` | Headings, current page in the menu, the disclosure link, circles |
| `--teal` | `#099197` | Every hover and tap, the shop videos heading, circles |

Light green is too pale for words on white.

## Type

| Token | Font | Weight | Tracking | Line height |
|---|---|---|---|---|
| Heading | Playfair Display | 700 | -0.04em | 0.92 |
| Everything else | Unbounded | 300, or 500 for "shop all" on the links page | -0.05em | 1.6 |

All text is lowercase, set with `text-transform: lowercase` so the written copy keeps its capitals. The affiliate line is the one exception and keeps normal capitals.

| Text | Desktop (1280 wide) | Phone (390 wide) |
|---|---|---|
| Links page heading | 330px, two lines | 130px, two lines |
| Links page links | 28px, 116px per row | 24px, 78px per row |
| Shop videos heading | 176px, one line | 104px, two lines |
| One video heading | 150px | 78px |
| Shop all heading | 164px, one line | 96px, two lines |
| Menu on other pages | 20px, 62px per row | 15.5px, one row at the bottom |
| Body and captions | 16px | 14px |
| Affiliate line and link | 12px | 12px |

In the "shop my videos" heading, "my" is small: 0.27em of the heading size, in the same font and color, on the same baseline as "shop". When the heading is on two lines, center "my" between the end of "shop" and the end of "videos". When it's on one line, keep the space on both sides of it even. The menus still say "shop videos".

Between the two sizes, scale headings with `clamp()`. Switch to the phone layout below 768px.

## Pieces

**Menu.** Links are stacked beside a 2px light green vertical line. The line starts at the top of the first link's text and ends at the bottom of the last one's. On phones, pages other than the links page use a single row at the bottom with the line across the top. The current page is pomegranate.

**Video cover.** This is a tall screenshot from the video with rounded corners, 28px on desktop and 20px on phones, and the title underneath. Covers sit at different heights on purpose. The whole cover is the link, and the newest video comes first. Only the newest one has a "new" tag: a small white pill with pomegranate text, 14px in from the top left corner of the cover. It moves to the next video by itself when one is added.

**Product.** This is a cut-out picture on a transparent background with a soft shadow, `drop-shadow(0 18px 16px rgba(17,47,44,.22))`, and the product name centered below. The picture and the name together are the link, and it goes to the store. On the shop all page, every other product sits on a circle. The colors run light green, pomegranate, then teal.

**One video.** The order down the page is heading, products, then the affiliate line. The video itself isn't shown here. The products are arranged loosely on one large light green circle. The design shows three. For more than four, use the shop all layout in the same spot so the names stay readable.

**Logo.** Emma's handwritten "eie" with the pomegranate tulip, in dark green. The artwork is `design/logo/emma-in-eden-logo.svg`, and the same drawing is inside `design/pages.html`. It is 190px wide at the top right on desktop, lined up with the left edge of the menu, and 104px wide at the top left on phones. It links to the links page and its label is "Emma in Eden, home".

## Logo files

Everything is in `design/logo`. Empty boxes haven't been decided. Ask Emma instead of filling them in.

| File | What it is | Colors | Width to height | Where it's used |
|---|---|---|---|---|
| `emma-in-eden-logo` (SVG, PNG) | The logo: cursive "eie" with one tulip as the dot on the i | `--dark-green` writing, `--pomegranate` tulip | 531 : 309 | Top of every page |
| `emma-in-eden-logo-white` (SVG, PNG) | The logo in one color | `--white` | 531 : 309 | |
| `emma-in-eden-logo-on-dark` (SVG, PNG) | The logo for dark backgrounds | `--white` writing, `--light-green` tulip | 531 : 309 | |
| `emma-in-eden-logo-three-tulips` (SVG, PNG) | The logo with a tulip on each letter | `--dark-green` writing, `--light-green`, `--pomegranate` and `--light-green` tulips | 531 : 344 | |
| `emma-in-eden-profile` (SVG, PNG) | The logo on a white square, 1080 x 1080px | Same as the logo, on `--white` | 1 : 1 | |
| `emma-in-eden-full-name` (SVG, PNG) | "emma in eden" as a slanted handwritten signature, no tulip | `--dark-green` | 2325 : 261 | |
| `emma-in-eden-full-name-white` (SVG, PNG) | The signature in one color | `--white` | 2325 : 261 | |
| `emma-in-eden-tulip` (SVG, PNG) | The tulip on its own | `--pomegranate` | 142.5 : 178 | |
| `emma-in-eden-tulip-pencil` (PNG only) | The same tulip, colored in with pencil, 1898 x 2402px | Shades of `--pomegranate` | 1898 : 2402 | |

- Every file has a clear background except the profile picture.
- The gaps between the pencil strokes are clear too, so the background shows through them.
- The lettering is drawn, not typed. There is no font to install, so don't retype it.
- "eie" stands for Emma in Eden.
- The dark green writing was compared with lighter greens and teal. Emma chose to keep the dark green.

| Logo rule | Decision |
|---|---|
| Smallest size | |
| Clear space around it | |
| Browser tab icon | |
| Social profile picture | |
| Where the signature is used | |
| Where the three-tulip logo is used | |
| Where the pencil tulip is used | |
| Hover on the logo | |

## Hover and tap

| Element | What happens | Timing |
|---|---|---|
| Every link, including headings that are links | Text turns teal | 0.2s |
| Video cover | Lifts 8px and tilts -1.5 degrees | 0.5s, `cubic-bezier(.2, 1.5, .4, 1)` |
| Product picture | Lifts 10px and tilts -4 degrees | 0.5s, `cubic-bezier(.2, 1.6, .4, 1)` |

Turn off the movement for people who have `prefers-reduced-motion` set.

## When things are missing or unusual

- **Long video title:** let it wrap to three lines and make the heading smaller if it would go past the edge.
- **Long product name:** wrap to two lines. Never cut it off.
- **Product no longer sold:** keep the picture and add "This product is no longer available." with no link.
- **Free or paid products:** show the matching line from `site-copy.md` right beside the product.
- **Picture still loading:** hold its space so the page doesn't jump.
- **Fonts still loading:** use `font-display: swap`, with Georgia and Verdana as stand-ins.

## Accessibility

- Every link needs a visible keyboard focus: a 3px teal outline, 6px away.
- Tap areas are at least 44px tall.
- Video covers and products use their name as the link text, and the picture gets empty alt text.
- Mark the current menu link with `aria-current="page"`.
- Contrast on white: dark green and pomegranate are fine at any size. Teal is about 3.8 to 1, so use it for large headings and hover only.

## Affiliate rules

- The line "As an Amazon Associate I earn from qualifying purchases." must appear word for word on pages with product links.
- No typed-in prices, and no Amazon star ratings or reviews.
- Store links use `rel="sponsored nofollow"`.

## Not decided yet

| Item | Decision |
|---|---|
| Layout wider than 1280px | |
| Links page when a link fails to open | |
| Shop videos page with no videos | |
| Shop all page with no products | |
| Picture that fails to load | |

## Still needed

- [ ] The empty boxes in the Logo files and Not decided yet tables
- [ ] Screenshot, title and product list for each video. The pictures in the design are stand-ins.
- [ ] Product pictures that are allowed to be used and cut out. Amazon has its own rules about its images, so check them before editing any.
- [ ] Email address
- [ ] Designs for the disclosure and page not found pages
