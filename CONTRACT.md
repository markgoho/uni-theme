# Consumer contract

`uni-theme` is a Hugo Module consumed by `mbu` today and a future
`scouting-university` repo. This file is the boundary a consumer can rely
on. Anything not listed here can change without a corresponding bump
convention (see `## Versioning`).

## Public custom properties

Only the **semantic** tokens defined in `assets/css/tokens-v2.css` are
public. Consumers may read and override these:

- Surfaces: `--surface`, `--surface-raised`, `--surface-sunken`,
  `--surface-inverse`
- Text: `--on-surface`, `--on-surface-muted`, `--on-surface-inverse`
- Accent: `--accent`, `--accent-container`, `--on-accent`,
  `--on-accent-container`
- Secondary: `--secondary`, `--secondary-container`,
  `--on-secondary-container`
- Outline: `--outline`, `--outline-variant`
- Error: `--error`, `--error-container`, `--on-error-container`
- Fonts: `--font-display`, `--font-body`
- Radius: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`,
  `--radius-full`
- Shadow: `--shadow-card`, `--shadow-raised`
- Spacing (`assets/css/spacing.css`): `--space-3xs` … `--space-3xl`,
  `--border-width-sm`/`-md`, `--border-radius-sm`/`-md`/`-lg`/`-pill`
- Type scale (`assets/css/typography.css`): `--step--2` … `--step-6`,
  `--font-weight-light`/`-regular`/`-semibold`/`-bold`/`-boldest`

**Not public**: raw color ramps in `assets/css/colors.css` (`--brown-*`,
`--olive-*`, `--teal-*`, `--v2-*`, etc). These back the semantic tokens
above and can be re-mixed or renamed freely.

## Public component CSS classes

`assets/css/layout.css` and `assets/css/base.css` are foundational
(`.container`, `.main`, `.visually-hidden`, reset rules) — every consumer
pulls both in. `assets/css/components/` holds classed, opt-in UI pieces:

- `breadcrumb.css` — `.breadcrumb`, `.breadcrumb__list`,
  `.breadcrumb__item`(`--current`), `.breadcrumb__link`,
  `.breadcrumb__separator`. Paired with `partials/breadcrumb.html`.
- `card-surface.css` — `.card-surface`, `.card-surface--wash`.
- `tag.css` — `.tag`, `.tag-group`, `.top-tags`.
- `timeline.css` — `.timeline`, `.timeline__item`, `.timeline__node`(`-text`),
  `.timeline__panel`.
- `icon.css` — `.icon--duotone`, styling the SVGs from `partials/icon.html`.
- `callout.css` — `.callout`, `.callout__icon`, `.callout__text`.
- `nav-card.css` — `.nav-cards-container`, `.nav-card-container`,
  `.nav-cards`, `.nav-card`, `.nav-card__icon`/`__title`/`__description`.
- `forms.css` — `.form-container`, `.form`, `.search-form`, `.date-grid`,
  `.form__label`/`__input`/`__error-message`/`__confirmation`, plus bare
  `fieldset`/`legend` styling.
- `search.css` — the whole search page: `.search-header`/`.search-description`,
  the form (`.search__form`/`__input`/`__clear`/`__message`/`__more`), and
  the results display (`.award-result` and its `__emblem`/`__body`/`__title`/
  `__requirements`, `.requirement-result` and its `__title`/`__path`/
  `__excerpt`). Paired with `partials/search/page.html` and
  `partials/search/scripts.html` — see `## Search page`. Result-card
  presentation is theme-owned as of uni-theme#14, so a consumer no longer
  ships result CSS of its own: `assets/css/search.css` in a consumer is
  **not loaded** and should be deleted.
- `drg-blocks.css` — the guide page's content blocks, all under the
  `req-` prefix despite the filename (see `## Page CSS`): `.req-callout`
  (`--safety`/`--fact`/`--tip`/`--prepared`; markup from
  `layouts/partials/drg/callout.html`: `__header` holding `__icon` and one
  `h3.__title`, then `__body`; a "Be Prepared!" label is an inline
  `span.__label` leading the title text on the same line, never a
  separate label above it), `.req-checklist`
  (`--print` for the print variant), `.req-requirement` (`--lead`/`--sub`),
  `.req-rail__inner` (the sticky in-page echo of the current requirement,
  paired with `.req-rail` in `drg.css` and behavior in `req-rail.ts`),
  `.req-external-link`/`.req-download`, `.req-video`, `.req-next-page`,
  `.req-experience-card`, `.req-org-card`, `.req-tabs`.

`callout.css`, `nav-card.css`, and `forms.css` currently have no markup
in `mbu` using their classes — they came from mbu unused, not vetted
against a live consumer. Treat them as available but unverified rather
than confirmed-working. Everything else in this section and in
`## Page CSS` below is verified against live `mbu` markup.

## Page CSS

`assets/css/pages/` holds whole-page shells. Unlike `components/`, each
file assumes a page template shaped a particular way — a consumer either
uses a matching template or gets unused rules, not a broken page.

Content-page shells (#152):

- `merit-badge-landing.css` — award overview page: `.badge-preview*`
  (the "What you'll do" card, markup from `layouts/partials/req-preview-list.html`,
  rows built by each consumer from its own data) and `.badge-resources*`
  (markup from `layouts/partials/resources-card.html`, which takes a
  generic rows slice of {icon, label, url}; callers own which links
  exist).

A section a consumer keeps for itself, because it is Scouting-specific
rather than shell: the `.discontinued-notice` styling stays with mbu's
merit-badge-specific partial of the same name, in
`css/components/discontinued-notice.css`.

Requirement-rendering shells, extracted from mbu's `drg-` (Digital
Resource Guide) pages per #150. The `drg-` class prefix was renamed to
the generic `req-` during extraction — no
class name here is merit-badge-specific, even though the filenames still
say `drg`/`merit-badge` (renaming the files themselves would break
`critical-css.html`'s fixed manifest for no behavioral gain):

- `drg.css` — the guide page shell: `.req-page-main`/`.req-page`/
  `.req-page-body`/`.req-body-grid`/`.req-content`, the desktop `.req-nav`
  and mobile `.req-mobile-nav` navs, `.req-rail` (paired with
  `.req-rail__inner` in `drg-blocks.css` and `req-rail.ts`),
  `.req-footer-nav`, `.req-illustration`, `.req-table-scroll`.
  `.req-sidebar`(`-wrap`) is defined once, in
  `merit-badge-requirements.css` below, since `drg.css` always loads
  alongside it (see #3 — two divergent definitions of the same selector
  silently cascade-fought each other).
- `drg-print.css` — the guide's print stylesheet: `.req-worksheet` and its
  parts, `.req-print-btn`/`.req-print-divider`/
  `.req-print-section`, plus `@media print` rules hiding `drg.css`'s and
  `drg-blocks.css`'s interactive chrome.
- `merit-badge-requirements.css` — the plain requirements-page shell:
  `.req-page`/`.req-main`/`.req-sidebar`(`-wrap`), the requirement-tree card family
  `.req-card`/`.req-child`(`-item`)/`.req-children` (`--options`/
  `--rail` variants), `.req-dock`, `.req-pill`, `.req-timeline`,
  `.req-toast`, `.req-guide-lookup`, `.req-text-list` (a node's structured
  `list`, see "Text utilities"), `.req-footnotes`(`__heading`/`__list`/
  `__item`/`__marker`/`__text`) (see "Footnotes").

## Requirement-rendering behavior

`assets/ts/deep-link.ts` and `assets/ts/req-rail.ts` (paired with `.req-rail`
above) are the interactive layer for both requirement-card families
(`merit-badge-requirements.css`'s `.req-card`/`.req-child` and
`drg.css`'s `.req-requirement`). `deep-link.ts` reads a `data-content-name`
attribute (set by the consumer's template, e.g. on `.req-card`/
`.req-child-item`) to label its `pirsch("requirement-copy-text", ...)`
analytics call — both names are generic; a consumer without Pirsch loaded
just skips the call (`typeof pirsch !== "undefined"` guard).

### The `.req-card`/`.req-child` markup, theme-owned

`layouts/partials/req-card.html` (depth-1), `req-child-item.html`
(depth ≥2, recursive), `req-children.html` (dispatches a group of
children to the `rail`/`options` variant it's told to use, and fails
the build on any other value),
`req-text.html`, and `req-pill.html` render the full `.req-card`/
`.req-child` markup `deep-link.ts` and `merit-badge-requirements.css`
depend on. A consumer maps its own data into a **node dict** and calls
`req-card.html` once per top-level requirement:

```
path          - dot-separated path, e.g. "3.a"                 (required)
marker        - bubble/marker text (depth-1 number, or nested
                marker "a."/"beef-cattle")                      (required)
content_name  - badge/rank name, for data-content-name + Pirsch (required)
title         - curated title, "" if none                       (optional)
text          - markdown body text, "" if none/boilerplate      (optional)
text_format   - "markdown" | "html", default "markdown". "html"
                for a consumer whose own pipeline already produces
                sanitized HTML (e.g. pre-rendered upstream content) --
                text is emitted via safeHTML instead of markdownify
                (optional)
pill          - {type: "select"|"all", count: N} or nil         (optional)
guide_href    - resolved study-guide URL, "" if none             (optional)
resources     - [{title, url}]                                  (optional)
list          - {type: "ul"|"ol", items: [string, ...]}, renders
                after this node's own text, inside the same text
                element -- see "Text utilities" below            (optional)
children      - [node, ...], same shape, recursive              (optional)
variant       - "rail" | "options", default "rail"; anything else
                is a build error                                (optional)
ring          - bool, options-variant marker-as-ring; default true (optional)
transition_num       - bool, number bubble carries a view-transition-name (optional, default false)
text_transition_key  - override the text block's transition key, default this node's own path-derived key (optional)
```

Every field is a pre-resolved scalar or slice — no Hugo `Page` object,
no site-specific lookup, ever passed in or performed inside these
partials. Content-bound resolution (a DRG guide-page lookup, `mbu`'s
`req-guide-lookup.html`/`req-guide-fragment.html`; a group's curated-vs-
derived title and whether every sibling in it resolved one;
`subrequirement_mode` → `pill`/`variant`) is the calling site's own job,
done before it builds the node dict — see `mbu`'s ADR 0002 and
`scouting-university`'s ADR 0005/0006/0008 for why that split holds.
**`variant` is never computed inside the theme.** A heuristic over
group content (e.g. "select mode → options") belongs to
whichever consumer's data it was derived from; auto-applying one
consumer's heuristic to another's data is exactly the kind of silent
behavior change this split exists to prevent.

**Empty-title-slot policy** (`layouts/partials/text/heading-for.html`):
a heading always renders and always carries `id="{path}"` on an actual
`h1`-`h6` — see the Pagefind invariant below — even with no curated
`title`:

- `title` set → shown normally, separate text block below.
- `title` empty, `text` a single short sentence (`text/lead-
  sentence.html` captures it whole) → the full text renders **visibly**
  as the heading (`req-card__title--verbatim`/`req-child__title--
  verbatim`), no separate text block. Nothing would be left to show
  there, and rendering it hidden instead would double the one sentence
  in `deep-link.ts`'s copy-text paste (title line + body line, same
  sentence twice).
- `title` empty, `text` opens with a label (`text/lead-strip.html`:
  "Birds. Do ALL of the following:", "Option B—Compound Bow Do ALL of
  the following:") → the label renders **visibly** as the heading, like
  a curated title; `req-text.html` strips the same label from the body
  and keeps it in `data-lead`. Both partials ask `text/lead-strip.html`,
  so a stripped label is always the one shown.
- `title` empty, `text` longer/multi-sentence → a derived lead sentence
  renders as a **visually-hidden** heading; the full text renders
  visibly in a separate text block. When a child node has a pill, the
  title row dissolves and the pill floats to the end of the text's
  first line (CSS only), so it never sits alone above the text.
- `title` and `text` both empty (a bare group stem) → `"Requirement
  {path}"`, hidden.

`req-card__title--verbatim`/`req-child__title--verbatim` are theme-owned
(styled in `merit-badge-requirements.css`, next to the base title
rules) — a consumer never supplies its own CSS for them.

**`site.Params.theme.hideReqChildTitles`** (bool, default `false`,
`req-child-item.html` only — `req-card.html`'s depth-1 heading is
unaffected) forces every child heading into the visually-hidden shape
regardless of what `text/heading-for.html` returned, so only the marker
and requirement text show. `node.title`/`node.text` still flow through
unchanged — a consumer sets this to stop rendering redundant per-child
headings on a page that already carries a group heading one level up,
while keeping `node.title` populated for other surfaces (search
results, landing-page previews, a future guide page) that read it
separately from this render path.

**`node.list` and promotion.** Stripping a trailing list out of
`node.text` can leave a short remaining sentence that would otherwise
promote into the heading (e.g. "Demonstrate first aid for the
following:"). A node with both a curated `title` and a `list` is
unaffected — promotion only ever applies when `title` is empty. A node
that relies on promotion (`title` empty, short remaining sentence) still
gets its list rendered: `req-card.html`/`req-child-item.html` call
`req-text.html` whenever `node.list` is set, even when text alone would
have promoted, passing an empty `text` so only the list appears in the
body below the promoted heading.

`layouts/partials/text/transition-key.html` derives the `view-
transition-name` key from a path (`"3.a"` → `"3-a"`); use it rather than
reimplementing the dots-to-hyphens-plus-digit/letter-boundary pattern
per call site — a consumer's own landing-page preview partial should
call the same helper so its keys agree with the requirements page's.

### Editions of the requirements

All with `css/components/req-versions.css` (in the critical CSS manifest):

- `partials/req-version-line.html` — one small line at the top of a
  requirements page that says which edition it shows: `.req-version-line`.
  It links to `#versions`.
- `partials/req-versions.html` — the switch between editions, for the end of
  the page: `.req-versions#versions`, `__title`, `__text`, `__nav`, `__list`,
  `__link`, `__note`, `__compare`. Each edition is a page with its own URL;
  the switch is plain links.
- `partials/req-changes.html` — what changed between two editions, in the
  requirements page's own `.req-card` tiles. `partials/req-change-summary.html`
  builds its input, and the jump list's, from the later edition's node dicts
  and the compared rows. A node's `change` dict (`req-change-nodes.html`)
  adds `<ins>`/`<del>` marks, a `.req-pill--change` tag, and the earlier
  wording in `.req-before`. Do not set `change` or `quiet` elsewhere.

The consumer keeps the earlier editions. Its build script compares two with
`assets/ts/requirement-diff.ts` (imported from `hugo/_vendor`, never sent to
the browser) and writes the `toPageRows` result to its data.
`text/requirement-number.html` prints a path as people write it ("4b(1)").
The latest edition stays at the award's own requirements URL. An earlier
edition's page sets `canonical_override` to it.

### The `deep-link.ts` markup contract

`deep-link.ts` selects, dock-targets, and copies text for a requirement
purely by reading this markup — nothing here is theme-internal, a
consumer's own `req-card.html`/`req-child-item.html` output (whether
rendered via the shared partials above or, historically, a local copy)
must match it exactly:

- **`[data-anchor="{path}"]`** on the whole node (`<li class="req-card">`
  at depth 1, `<li class="req-child req-child--{variant}">` nested) is
  the single thing that makes an element "a requirement" to this script.
  `tabindex="-1"` is required on it (focus-driven scroll-into-view and
  the no-JS `:focus-within` fallback both depend on it).
- **`data-content-name`** (own or nearest ancestor) labels the
  `requirement-copy-text` Pirsch event.
- **`data-guide`** (optional) is the study-guide URL; omitted entirely
  when there is none — the dock's guide button hides itself on
  `href=""`.
- **Body scope**: `:scope > .req-card__panel` (depth 1) or `:scope >
  .req-child__body` (nested). Every requirement has one.
- **Title**: `:scope > .req-card__header .req-card__title` (depth 1) /
  `:scope > .req-child__title-row > .req-child__title` (nested).
- **Text**: `:scope > .req-card__text` / `:scope > .req-child__text`.
- **Resources**: `:scope > .resources li a`.
- **Recursion**: `:scope > .req-children > [data-anchor]`.

`deep-link.ts`'s copy-text paste (`requirementText()`) is Scouting
America's wording only. A promoted title (`--verbatim`, shown as the
heading) is official text, so it emits `"{path}. {title}"` then the body
on the next line. A curated title is our label and is not pasted: the
node emits `"{path}. {body}"`, or, with no body, nothing of its own
before its children (a lone node with neither body nor children pastes
its curated title so the paste is never a bare number). When `req-text.html`
strips a lead sentence that echoes the heading, it keeps that sentence
in `data-lead` on the text element, and the paste puts it back in front
of the body. A
`visually-hidden` heading is derived and never pasted. This is
why a hidden-derived node's body renders the **full**, unstripped text
(including the sentence the derived heading was built from) rather than
having it echo-stripped: the same sentence would otherwise exist nowhere
a sighted reader can see it, since the derived heading is visually
hidden. `req-text.html`'s title-echo stripping only ever runs against a
CURATED title (`node.title`, never `text/heading-for.html`'s `display`)
for exactly this reason — stripping against a derived title would delete
the requirement's own opening words from the only place they're visibly
shown. A label stripped with no curated title is shown as the heading
instead (see the empty-title-slot policy), and nothing is stripped when
`hideReqChildTitles` hides the heading.

### The Pagefind non-blank-heading invariant

**The id goes on the heading, never the wrapping `<li>`, and the heading
is never blank.** Pagefind's Route A sub-result grouping needs the `id`
on an actual `h1`-`h6` with real text to bound an excerpt region
correctly; an `id` on the `<li>` instead yields no sub-results at all,
and a blank heading yields an unusable sub-result title. Both `mbu` and
`scouting-university` re-derived this independently, empirically,
against a live `pagefind.search()` index rather than from Pagefind's own
docs. `text/heading-for.html`'s fallback chain (derived lead sentence,
then `"Requirement {path}"`) exists entirely to guarantee this — see
indexing convention 1 below, which states the id-placement half of the
same rule.

## DRG shortcodes and guide layouts

`layouts/shortcodes/drg/*.html` (16: `requirement`, `inherited-
requirement`, `tip`, `did-you-know`, `safety-first`, `be-prepared`,
`checklist`, `external-link`, `download`, `video`, `next-page`,
`org-card`, `experience-card`, `cross-link`, `related-guide`, `image`;
plus top-level `cross-link` and `related-guide`) render the `req-*`
markup `drg-blocks.css`/`drg.css`/`drg-print.css` style, for use inside
a guide page's markdown body. They serve both consumers: mbu keeps only
its one-off `phishing-email` locally, scouting-u none (uni-theme#39).
A local copy with the same name still wins by Hugo's site-over-module
precedence, so a consumer that keeps one also owns its `.md` variant.

**Markdown variants.** Each shortcode has a `<name>.md` next to its
`<name>.html`. Hugo picks it when the page renders in the `markdown`
output format; without one, Hugo falls back to the `.html` output, which
puts HTML in the Markdown twin. So a consumer-local shortcode used on a
page with a Markdown twin needs its own `.md` variant. Logic that both
variants need lives in one partial, so they cannot drift:
`drg/link-target.html` (cross-link/related-guide URL),
`drg/inherited-text.html` (the inherited-requirement grammar merge),
`drg/requirement-text.html` (the lead-requirement sentence strip),
`drg/image-resolve.html` (manifest lookup), `drg/blockquote.md`
(Markdown blockquote builder). Mapping: requirement and
inherited-requirement → blockquote with the bold number; tip,
did-you-know, safety-first, be-prepared → blockquote with a bold label;
checklist → bold title and a task list; video, external-link, download,
org-card, cross-link, related-guide → Markdown links with absolute URLs
and the description; experience-card → bold title and details; image →
`![alt](absolute ImageKit URL)` and the caption in italics; next-page →
nothing.

**`drg/image`** resolves `src` (`images/<id>.avif`, `.png`, or a bare
id) against the guide's `images.json` manifest (a page resource of the
page or its parent) and serves it from ImageKit through
`imagekit/img.html`. A local `images/<id>.png` page resource, when
present, renders through `drg/local-image.html` instead (a freshly
generated image before upload). Site params:

```
[params.drg.image]
  path      = "/mbu-assets/merit-badges/%s/guide/%s"   # REQUIRED; printf of
                                                      # (manifest "badge" or
                                                      # "rank" key, image id)
  max_width = 800                                     # default 800
```

Every shortcode here follows the node-dict split above: `.Get`/`.Inner`
and the calling page's own `.Params`/`.Page.Store` only, never a
`hugo.Data` lookup.

**`requirement` and `inherited-requirement` take a `text_format`
param** (`"markdown"` default | `"html"`), same convention as the
node-dict's own `text_format` field above. Requirement text sourced
from a JSON dataset is typically already pre-rendered HTML (embedded
`<a href>`, `<sup>` footnote markers) rather than markdown; running it
through `markdownify` is a second, unrelated goldmark pass that
silently strips those tags to `<!-- raw HTML omitted -->` on any
consumer without `markup.goldmark.renderer.unsafe = true` set (mbu sets
it; a rank consumer following the plan's own constraints does not).
Discovered empirically verifying this port: `.Inner` substituting into
a `{{< >}}`-delimited shortcode's output is safe (goldmark never
touches it), but a shortcode's own subsequent `| markdownify` call on
that same string is not the same operation and does not inherit that
safety. Pass `text_format="html"` for pre-rendered source text — e.g.
scouting-u's Phase 3 scaffold, which writes the exact rank-JSON `text`
verbatim, should always pass it. The `requirement` shortcode also
threads `text_format` through `Page.Store.Set "leadRequirement"` so
`guide.html`'s `.req-rail` renders the same string the same way.

**`inherited-requirement` needs the parent's text.** mbu's former local
copy looked it up itself via `index hugo.Data "merit-badges" $slug`
and a recursive tree walk, which breaks that split. The theme's copy
keeps mbu's grammar/merge algorithm (verb detection, article insertion,
sentence-trimming, capitalization — pure text transformation, not a
lookup, in `drg/inherited-text.html`) and takes the text as a param or
from a consumer hook:

```
inherited-requirement:
  number       - requirement number, e.g. "6.a"
  topic        - the child's own (possibly bare) text, or .Inner
  parent_text  - The parent requirement's verbatim text, pre-resolved
                 by the calling site (e.g. scouting-u's Phase 3
                 scaffold, which reads rank JSON directly and can write
                 the exact string as a literal param at generation
                 time — no runtime Hugo lookup needed). When omitted,
                 the drg/parent-text.html hook resolves it.
  req_path     - optional, passed to the hook.
```

**`drg/badge-data.html` hook.** Params: the badge slug. Returns the badge
data that `drg/derive-nav.html` builds a guide's page list from, or `""`.
The default is `hugo.Data "merit-badges" <slug>`. Override it when a guide
still covers an earlier edition of the requirements than the site's
current data.

**`drg/print-notice.html` hook.** Params: the guide section Page. Markup for
a notice under the title of the guide's print version (`guide-print.html`).
Empty by default.

**`drg/parent-text.html` hook.** Params (dict): `page`, `number`,
`req_path`. Returns the parent's text or `""`. The theme default returns
`""` (the topic then shows alone). A consumer whose content omits
`parent_text` overrides this partial with its own data lookup — mbu does
(walks `hugo.Data "merit-badges" <badge slug>` by path), so mbu content
needs no change and mbu needs no local copy of the shortcode. The
lookup stays in the consumer, per the node-dict split above.

**`requirement` text from a consumer hook.** `requirement` takes its
text from `.Inner`. When `.Inner` is empty (self-closed
`{{< drg/requirement number="1a" />}}`), it asks the
`drg/requirement-source.html` hook instead. Params (dict): `page`,
`number`, `req_path` (the shortcode's optional `req_path` param, `""`
when not given), `children` (bool, the shortcode's `children="true"`:
append the requirement's subrequirements, as Markdown, so one quote
shows a parent and its list). Returns the requirement's text or `""`. The theme
default returns `""`, so an empty `requirement` renders nothing, as
before. mbu overrides it to read `hugo.Data "merit-badges" <badge slug>`
by path, so its guides quote requirements by number and never keep a
copy of the text. Non-empty `.Inner` always wins, as an explicit
override (curated option labels). The resolved text gets the same
lead-sentence trimming and `text_format` handling as `.Inner`.
`inherited-requirement` with neither `topic` nor `.Inner` asks the same
hook (`children` false) for its topic, so a self-closed one keeps no
copy of either text.

`layouts/_default/guide.html` and `guide-print.html` are the page
shells for a `layout: guide`/`layout: guide-print` page. They live
under `_default/`, not a type-specific directory, because a consumer
whose guide content sits under a type-specific section (mbu's own
`layouts/merit-badges/guide.html`, more specific, always wins there and
never resolves to this file) is expected to keep its own copy; this
file is for a consumer selecting the layout purely by front-matter
`layout:`. `guide-print.html` serves every consumer; mbu keeps no
copy. Both read the guide's page list (`guide_nav`) through
`drg/resolve-nav.html`, which takes front matter first and derives the
list otherwise; `identity` is read off
`.Params`/`.CurrentSection.Params`/`.Parent.Params`, and its `title`
names the award in the page head. The head's tab row comes from
`award-tabs.html` with the guide section's parent as the award.
`.Page.Store.Get "leadRequirement"` (set by the `requirement` shortcode)
feeds `.req-rail`.

The requirement card no longer carries a group-label eyebrow: a group
label now appears only in the guide sidebar/print nav and a guide
page's `.md` twin, all routed through `text/group-label.html`
so a label numbered for only its first member (e.g. `"4. Saving &
Investing"` over requirements 4-6) drops that leading number instead of
misattributing it to every member.

`layouts/partials/drg/sidebar.html` is the guide's sticky sidebar plus
mobile nav, generalized from mbu's local `merit-badges/drg-sidebar.html`.
Params:

```
page       - the current guide Page (resolves the "active" nav item)
guide_nav  - [{group_title, items: [{title, url}]}, ...]
worksheets - [{title, url}], the guide's `layout: printable` pages;
             optional, listed last under "Worksheets"
print_page - the "print complete guide" Page, nil renders no item
audience   - {title, note, icon} for a guide written for adults, nil for
             a Scout's guide: heads the list and names the phone control
```

Pass `guide_nav` and `worksheets` from `drg/resolve-nav.html`. For badge
data, it lists every page of the guide. An item below its group's own
items has two more keys: `level` (2 under a numbered requirement, 3 or
more below a lettered one) and `marker`. The sidebar folds level 3 and
deeper under the lettered row, open when it holds the current page.

### Audience guides

A guide written for adults (mbu's counselor guides, a future leader
guide for rank requirements) sets `audience` in its section's front
matter, usually through `cascade` so every page has it:

```yaml
audience:
  title: "Counselor guide"            # page-list heading; accent on the overview
  note: "For merit badge counselors"  # second line under the heading
  icon: users-three                   # optional, default users-three
  tag: "For counselors"               # page-head flag on every page
```

`_default/guide.html` reads it off the page or its guide section. A
consumer with its own guide layout does the same: pass `audience` to
`drg/sidebar.html`, `tag` as `page-head.html`'s `flag`, and add
`req-page--audience` to `.req-page`, which tints the page list gold
(`.req-audience*` style the heading).

## Dark mode

Dark mode is the `.dark` class on `<html>`, set before first paint by
`partials/head/theme-init.html` (theme-owned) and toggled at runtime by
`assets/ts/theme-toggle.ts`. `.theme-v2` / `.theme-v2.dark` carry the v2
palette; today's default (`:root`) is the v1 look. A consumer's own CSS
may key off `.dark` the same way.

## Public button classes

`.button`, `.button-secondary`, `.button-icon`, `.button-small` from
`assets/css/button.css`. Compose new variants as separate classes (see
`## Asset path collisions`) — don't add new modifiers directly to
`button.css` from a consuming repo.

## Icons

`partials/icon.html` resolves an icon name (and weight) to an SVG partial
under `partials/icons/<name>.html` (regular) or
`partials/icons/duotone/<name>.html`:

```
partial "icon.html" (dict "name" "tree-evergreen" "class" "req-card__icon")
partial "icon.html" (dict "name" "tree-evergreen" "weight" "duotone")
```

Params: `name` (required), `weight` (`"regular"` default or `"duotone"`),
`class`, `size`, `title` (accessible name; when present the icon gets
`role="img"` and a `<title>`, otherwise `aria-hidden="true"`). An unknown
`name` or a weight not vendored for that name fails the build loudly via
`errorf`.

The full icon set (Phosphor regular + duotone) is theme-owned; consumers
do not maintain their own copies.

## Header/footer parameters

The theme also owns `layouts/404.html`: a page head with a search field
and two link tiles, Home and the masthead call to action
(`params.theme.cta`). Optional `[params.theme.notFound]` `title` / `text`
replace its copy. A site's own `layouts/404.html` would shadow it.

`partials/header.html` and `partials/footer.html` render site chrome from
`[params.theme]` in the consumer's `hugo.toml`:

- `siteTitle`, `siteTitleShort` — text logo (see below) and footer/copyright
  branding. Copyright reuses `siteTitle`; there is no separate param.
- `tagline` — shown under the footer brand title.
- `cta.label` / `cta.href` — optional. Omit the `[params.theme.cta]` table
  entirely to suppress the navbar CTA button.
- `footerColumns` — list of `{title, links: [{label, href}]}` tables,
  rendered as the footer nav columns.

Nav links (`.Site.Menus.main`), the `/search/` link, and the theme toggle
are fixed chrome — not parameterized.

All chrome styling (`.navbar__*`/`.footer__*` in `assets/css/header.css`
and `assets/css/footer.css`, including the `.visually-hidden` utility
those partials rely on), and the theme-toggle behavior
(`assets/ts/theme-toggle.ts`, pulled in via `resources.Get`), are
theme-owned. A consumer needs no CSS/JS of its own for the chrome to
render and function correctly.

There is no `errorf` validation on these params; a consumer that omits a
required one (e.g. `siteTitle`) gets an empty render, not a build error.

### Feedback form

`[params.theme.feedback]` `endpoint` turns on the feedback form
(`partials/feedback.html`, `assets/ts/feedback.ts`). Without it, nothing
renders. With it, every page that uses `baseof.html` has the form and a
button for it in the footer. Every page with a `page-head.html` band also
has a "Give feedback" button level with the breadcrumb, except the home
page.

The form posts JSON to `endpoint`, on the same origin: `kind`
(`"problem"`, `"confusing"` or `"idea"`), `message`, `page` (the path),
`email` (only where asked) and `website` (a trap: a person leaves it
empty). Any 2xx is a success,
and 429 says to wait. Anything else keeps the reader's text and says it
was not sent.

An email address is asked for only on a page for adults: one with
`audience`, or with `feedbackReply: true` in its front matter.

### Logo override

The logo renders via `partials/theme/logo.html`, which a consumer can
override with its own `layouts/partials/theme/logo.html` (e.g. an image
mark) — this is a plain Hugo layout override, not a new param. The
default renders `siteTitle`/`siteTitleShort` as text.

## Image CDN (ImageKit)

`partials/imagekit/img.html` renders every ImageKit-backed `<img>`;
`partials/imagekit/url.html` builds a single ImageKit URL. Both read the
consumer's account/CDN settings from `[params.imagekit]` in `hugo.toml`:

- `endpoint` (required) — e.g. `https://ik.imagekit.io/<account>`. There
  is no default; `url.html` fails the build via `errorf` if unset.
- `widths` — the responsive srcset ladder, e.g. `[400, 600, 800, 1200,
  1600]`. If unset (or empty), `img.html` falls back to a single-source
  `<img>` at the requested `maxWidth`/`width` with no `srcset`.

```
partial "imagekit/img.html" (dict
  "path"   "/merit-badges/camping/guide/tick-removal"
  "alt"    "…"
  "width"  800
  "height" 450
  "sizes"  "(max-width: 800px) 100vw, 800px")
```

`path`, `alt`, `width`, `height`, and `sizes` are always required and
caller-supplied — the partials hold no image-path or transform-preset
assumptions of their own. See the doc comment atop `img.html` for the
full param list (`v`, `maxWidth`, `tr`, `class`, `loading`,
`fetchpriority`, `decoding`, `attrs`).

Image quality and output format are **not** URL params here — they're
account-level settings in the ImageKit dashboard. A new consumer's
ImageKit account must have its dashboard configured to match (or
intentionally differ from) `mbu`'s before images will render at the
expected quality/format; there is no build-time check for this.

## Base template and head partials

`layouts/_default/baseof.html` is the site's HTML skeleton. It wires in
the `head/*` partials below, then exposes these blocks for pages to
override:

- `html-class` — class list on `<html>` (defaults to `"theme-v2"`).
- `hero` — full-bleed content before `<header>`.
- `header` — defaults to `partial "header.html"`.
- `main` / `main-class` — page body / extra class on `<main>`.
- `footer` — defaults to `partial "footer.html"`.
- `head-styles` / `head-scripts` — inserted mid-`<head>`, after critical
  CSS / before non-critical CSS and analytics respectively.
- `footer-scripts` — end of `<body>`.

`layouts/partials/head/`:

- `site.html`, `theme-init.html` (sets `.dark` pre-paint, see
  `## Dark mode`), `resource-hints.html`, `meta.html` — head boilerplate.
  `theme-init.html` also writes the `theme-color` metas (the masthead
  olive per theme) and points them at the site's chosen theme;
  `theme-toggle.ts` keeps them in step. A consumer's own `meta.html`
  must not add `theme-color`.
  `llms-links.html` (called right after `meta.html`) emits the Markdown
  and `llms.txt` alternate links. It is a separate partial so a consumer
  that overrides `meta.html` keeps them (see
  `### Markdown alternates for LLMs`).
  `resource-hints.html` hardcodes `dns-prefetch` hints for
  `filestore.scouting.org`, `api.pirsch.io`, and `www.clarity.ms`, and a
  `prefetch` for `/pagefind/pagefind-ui.js` — all mbu-specific; a
  consumer without those domains/pagefind gets a harmless dead hint, not
  a build error.
- `analytics.html`, `clarity.html` — read their tracking codes from
  `[params.analytics]` in the consumer's `hugo.toml`:
  - `pirsch_code` — Pirsch site code. No `<script>` emitted when unset.
  - `clarity_id` — Clarity project ID. No `<script>` emitted when unset.
- `critical-css.html`, `non-critical-css.html` — concatenate a **fixed,
  mbu-specific manifest** of asset paths, in that exact order. Many
  entries resolve to theme-owned files (the `css/components/` and
  `css/pages/` files documented above). The consumer-owned paths
  (`css/badge-view-transitions.css`,
  `css/components/discontinued-notice.css`) are optional: a site that
  has the file gets it concatenated in place, a site without it skips
  it. A missing theme-owned path fails the build via `errorf`. Read the
  manifest itself for the current split rather than trusting a list
  here. A consumer does not need its own `critical-css.html` override.

  Order matters as much as presence: where a theme file was split so the
  consumer could keep the non-generic part (`css/badge-view-transitions.css`
  after `css/view-transitions.css`), the consumer-owned file is
  concatenated immediately after its parent, which is what keeps the
  cascade identical to before the split.

  This is the one theme-owned file that most clearly encodes mbu's
  specific asset layout rather than a generic one.

### Markdown alternates for LLMs

The module config (`hugo.toml`) defines a `markdown` output format: media type `text/markdown`, base name `index`, `isPlainText = true`, `rel = "alternate"`. A page that outputs it gets `<page>/index.md` next to its `index.html`. Current Hugo ships the same format and the `text/markdown` media type built in; the theme defines the format so every consumer gets the same values, and does not redefine the media type, because a narrower suffix list would change it.

The format is defined but not turned on. A consumer opts in per page kind with `[outputs]` in its `hugo.toml` (for example `page = ["html", "markdown"]`) or per page with front-matter `outputs`. Both replace the default list, so keep `"html"` in it. The theme ships `layouts/_default/guide.md`, `single.md`, and `list.md` next to their HTML templates (uni-theme#41). Each writes `# Title`, the description, then the body through `partials/text/markdown-body.md`: `.RenderShortcodes` (raw Markdown with each shortcode rendered by its `.md` variant; `.Content` would be goldmark HTML), HTML comments removed, and root-relative link targets (`](/path`) made absolute, because an LLM reads the `.md` alone. `guide.md` also writes, right after the H1, the `drg/md-context.md` hook: which award the guide is about, so an LLM that fetches one guide `.md` alone knows. The hook gets the guide Page and returns a Markdown string; the default reads `identity.title` (page, section, parent, as `guide.html` does) and writes "Part of the <title> guide: [<section title>](<section twin URL>)" on a guide page, "The <title> guide." on the guide index, and nothing without an identity title. A consumer overrides it for its own wording (mbu: from `badge_name`). It also writes the group label (in italics, so `1. Group` does not parse as a list item) and a prev/next list from `drg/resolve-nav.html`, each link to the target's `.md` twin when it has one, else its absolute HTML URL; `list.md` writes one link per child page through `llms/page-url.md`. `guide-print.html` has no twin: do not turn on `markdown` for print pages. A consumer that overrides an HTML layout in a more specific place (for example `layouts/merit-badges/guide.html`) checks whether the theme's `.md` twin leaves out page content, and adds its own `.md` there if it does. Raw HTML in content passes through to the twin unchanged, so keep it out of pages that have one.

`head/llms-links.html` (called from `baseof.html` right after `head/meta.html`, so a consumer override of `meta.html` does not drop it) adds one `<link rel="alternate" type="text/markdown" href="…">` for each `text/markdown` output the page has, with an absolute URL. A page without one gets no link.

On the home page only, `head/llms-links.html` also adds `<link rel="alternate" type="text/plain" href="…/llms.txt" title="llms.txt">` when the site has an output format named `llms` on the home page (see `### LLM discovery files`). The name `llms` is the contract; the href comes from that format's permalink.

### LLM discovery files

The theme ships three home-page text outputs (uni-theme#40). Each is off until the consumer adds it to `[outputs] home` (keep `"html"` and the other formats it already has):

| Output | Format name | File | Template |
| --- | --- | --- | --- |
| robots.txt | `robots` (Hugo built-in) | `/robots.txt` | `layouts/home.robots.txt` |
| llms.txt ([llmstxt.org](https://llmstxt.org)) | `llms` | `/llms.txt` | `layouts/home.llms.txt` |
| llms-full.txt | `llmsfull` | `/llms-full.txt` | `layouts/home.llmsfull.txt` |

- The full-text format is named `llmsfull`, not `llms-full`. Hugo does not resolve a hyphenated format name in a template file name: `home.llms-full.txt` also rendered the `robots` output. Its base name keeps the `/llms-full.txt` URL. Use `.OutputFormats.Get "llmsfull"` to link it.
- The robots template is `home.robots.txt`, not `robots.txt`. With the `llms` formats on, Hugo ranks `home.llms.txt` above a bare `robots.txt` for the home page's robots output. A consumer's own `layouts/robots.txt` loses to the theme's `home.robots.txt`, so delete it; to customize, override `home.robots.txt`. A consumer with a static `static/robots.txt` and no `robots` output sees no change.
- **robots.txt**: `User-agent: *`, `Allow: /`, then `Content-Signal: search=…, ai-input=…, ai-train=…` in the same group ([contentsignals.org](https://contentsignals.org)), then `Sitemap:`. Values come from `[params.llms.content_signal]` (`search`, `ai_input`, `ai_train`), each `"yes"` by default.
- **llms.txt**: `# {site.Title}`, a `>` summary, a link to `llms-full.txt` when the `llmsfull` format is on, then the `llms/sections.md` hook.
- **llms-full.txt**: `# {site.Title}`, the `>` summary, then the `llms/full.md` hook.
- The summary is `params.llms.summary`, else `params.theme.tagline` (`partials/llms/summary.md`).

Hook partials (override in the consumer's `layouts/partials/llms/`). Both get the home Page as context and output Markdown. Neither may emit HTML.

- `llms/sections.md`: the H2 sections of llms.txt (`## Merit Badges`, `## Ranks`, …). The default lists the home page's top-level sections and writes nothing when there are none.
- `llms/full.md`: the body of llms-full.txt, normally one `## <award>` section per award with its requirements through `text/requirements.md`. The default writes nothing.

`partials/llms/page-url.md` returns the absolute URL an LLM should read for a page: its `markdown` twin when it has one, else its HTML permalink. Use it for every link in the hooks.

A consumer still adds Firebase headers itself: `/llms.txt` and `/llms-full.txt` → `text/plain; charset=utf-8`, `**/*.md` → `text/markdown; charset=utf-8`.

### Agent discovery files

The theme ships three home-page JSON outputs for agent discovery. Each is off until the consumer adds it to `[outputs] home`:

| Output | Format name | File | Template |
| --- | --- | --- | --- |
| Agent Skills index ([v0.2.0](https://github.com/cloudflare/agent-skills-discovery-rfc)) | `agentskills` | `/.well-known/agent-skills/index.json` | `layouts/home.agentskills.json` |
| ARD manifest ([agenticresourcediscovery.org](https://agenticresourcediscovery.org)) | `ard` | `/.well-known/ard.json` | `layouts/home.ard.json` |
| ARD manifest, predecessor path | `aicatalog` | `/.well-known/ai-catalog.json` | `layouts/home.aicatalog.json` |

- A consumer writes each skill at `assets/agent-skills/<name>/SKILL.md`, with `name` (equal to `<name>`, else the build fails) and `description` in YAML front matter. `partials/agents/skills.html` publishes each one at `/.well-known/agent-skills/<name>/SKILL.md` and returns name, description, absolute URL, and `sha256:<hex>` of the published bytes. Both JSON outputs list skills only from this partial.
- **ARD**: `specVersion` `"1.0"`, `host` (site title, home URL), one entry per skill: identifier `urn:air:<host>:skill:<name>`, type `application/agent-skills+md`. `representativeQueries` come from `[params.agents.representative_queries]`, one array per skill name (ARD asks for 2–5). `ard.json` and `ai-catalog.json` have the same body; the second exists because some scanners read only the old path.
- `head/llms-links.html` adds `<link rel="ard" type="application/json" href="…">` on the home page when the `ard` format is on.
- Firebase's default `"ignore": ["**/.*"]` drops `.well-known/` from the deploy. A consumer replaces it with patterns that keep `.well-known/` (for example `**/.DS_Store`, `**/.git/**`).
- A consumer still adds Firebase headers itself: `/.well-known/**` → `Access-Control-Allow-Origin: *` (ARD asks for it). Firebase already serves `.json` as `application/json`. A `Link` header on `/` that points at these files is also the consumer's (`firebase.json`).

### Requirement Markdown

`partials/text/requirements.md` renders a requirement tree as Markdown. It is the plain-text twin of `req-card.html`/`req-children.html`/`req-child-item.html` and takes the same node dicts (see "Requirement-rendering behavior"). Use it for every Markdown surface that shows requirements (a requirements page's `.md` twin, `llms-full.txt`), so the HTML page and each text output build from one mapping and cannot drift.

```
{{ partial "text/requirements.md" (dict "nodes" $nodes "footnotes" $footnotes) }}
```

- `nodes` (required): a slice of node dicts. `footnotes` (optional): the same `[{marker, text, text_format}]` slice that `req-footnotes.html` takes; it renders `[^marker]: text` definitions after the list.
- Returns a string. Call it from a plain-text output format (`markdown`, `llms-full`). An HTML template escapes it.
- One list item per node, nested two spaces per depth: `- **{path}** *{title}* ({pill}) {text}`. The label is `path`, not `marker`, because a path (`6.a`, `6.beef-cattle`) stands alone and keeps a named option's name. The title shows only when it is set and the text does not start with it. The pill uses `req-pill.html`'s wording (`Choose N`, `Do all`). `list` renders as a nested list and `resources` as a nested `Resources:` item.
- `variant`, `ring`, `transition_num`, `text_transition_key`, `content_name`, and `guide_href` are ignored. The heading promotion policy (`text/heading-for.html`) does not apply: the text renders once, in full.

`partials/text/markdown-text.md` converts one text to Markdown, for any text twin that shows requirement text (`text/requirements.md`, the DRG shortcode `.md` variants). Params: `text`, `text_format` (required, same rule as `text/render.html`). `"markdown"` returns unchanged. `"html"` rewrites `<sup>` groups of `#fn-N` links to `[^N]` refs, `<a>` to `[text](href)` (a root-relative href gets the site base URL), `<ul>`/`<ol>`/`<li>` to list lines (flattened to one level), `<br>`/`<p>` to line breaks, `<strong>`/`<em>` to `**`/`*`, then strips every other tag and decodes entities.

`exampleSite` renders the same fixture nodes (`layouts/partials/fixture/requirements.html`) as HTML (`index.html`) and as Markdown (`index.md`). The `build-fixture` CI job fails if any generated `.md` file contains an HTML tag or `{{`.

## JSON-LD partials

`partials/json-ld/organization.html` hardcodes mbu's name, description,
and GitHub URL, and reads `data/badge-images.json` (`.site["og-default"].v`)
plus `partials/imagekit/url.html`. `partials/json-ld/breadcrumb-auto.html`
is generic except for the same `guide`→"Digital Resource Guide" label
mapping as `partials/breadcrumb.html` below. Both are override points
(replace the file locally per the `theme/logo.html` precedent), not
parameterized.

`partials/json-ld/merit-badge-landing.html` and
`merit-badge-requirements.html` render `Course` schema for a badge's
landing and requirements pages. These two are still merit-badge-shaped,
not generic: they read `hugo.Data "merit-badges"` keyed by
`.File.ContentBaseName`/`$badge.File.ContentBaseName` for fields like
`slug`, `requirements`, `eagle_required`, and `pamphlet_url`. A future
rank-schema consumer needs its own partials, not a dict-driven call into
these — scouting-u's rank data has no `pamphlet_url`/`eagle_required`/
`subrequirements` equivalent (see uni-theme#23).

`drg-index.html` and `drg-requirement.html` render `LearningResource`
schema for a Digital Resource/Requirements Guide, and **are** generic:
both read `.Params.badge_name` (mbu) **or** `.Params.rank_name` (a rank
consumer) for the subject's name, and `.Params.drg_noun` (default
`"Merit Badge"`, mbu never sets it) for the noun used in the schema's
`name`/`description` fields — a rank consumer sets `drg_noun: "Rank"`.
No `hugo.Data` lookup in either partial; every field is a pre-resolved
Param the calling content/scaffold already wrote, per the node-dict
split above. The guide-label string (`"— Digital Resource Guide"`
suffix in `drg-index.html`'s `name`, `drg-requirement.html`'s
`isPartOf.name`) reads the same `site.Params.theme.guideLabel` param as
`## Breadcrumb` below. `drg-index.html`'s provider name reads
`.Site.Title`; everything else that names the org hardcodes "Scouting
America" as the awarding body, which is correct for any Scouting
America program, not mbu-specific.

## Breadcrumb

`partials/breadcrumb.html` and `partials/json-ld/breadcrumb-auto.html`
render the ancestor-to-current trail via `.Parent` walking. Both
hardcode one label override via `site.Params.theme.guideLabel` (default
`"Digital Resource Guide"`, mbu's existing string — mbu never sets the
param so its output is unchanged): pages with `.Layout "guide"` on an
`.IsSection` render that label. `partials/breadcrumb.html` additionally
renders "Requirements" for pages with `.Layout "requirements"`;
everything else in both partials uses `.Title`. A consumer without
those layouts gets plain `.Title` crumbs — harmless, not an error. A
rank consumer sets `[params.theme] guideLabel = "Digital Requirements
Guide"` in `hugo.toml`.

## Text utilities

Two internal partials resolve `text_format` so downstream code doesn't
have to. Neither takes a default for `text_format` — both `errorf` on
anything other than `"markdown"`/`"html"`, since the node-dict default
(`"markdown"`) lives exactly once, at `req-card.html`/
`req-child-item.html` per the node dict above; a forgotten pass anywhere
downstream now fails the build instead of silently defaulting to the
format that strips a consumer's HTML.

`partials/text/plain-text.html` resolves text to a plain-text string:
`markdownify` → `plainify` → `htmlUnescape` for `"markdown"`; `plainify`
→ `htmlUnescape` for `"html"` (the `htmlUnescape` undoes `markdownify`'s
own smart-quote entities, e.g. `'` → `&rsquo;`, that `plainify` doesn't
decode and raw output would otherwise double-escape). Params: `text`,
`text_format` (required). Returns a plain-text string.

`partials/text/render.html` renders text as safe HTML: `markdownify` for
`"markdown"`, `safeHTML` for `"html"`. Params: `text`, `text_format`
(required). Returns safe HTML. `req-text.html` and `req-footnotes.html`
both call this for their final
output, rather than each branching on `text_format` itself.

`req-text.html` additionally takes an optional `list` param —
`{type: "ul"|"ol", items: [string, ...]}` — rendered as a real
`<ul>`/`<ol class="req-text-list">` immediately after the text above,
inside the *same* element (`.req-card__text`/`.req-child__text`), not as
a sibling. Items are plain text, auto-escaped; there is no per-item
`text_format`. See the node dict's `list` field and "`node.list` and
promotion" above.

`partials/text/lead-sentence.html` reduces already-resolved plain text
(the output of `text/plain-text.html`) to its leading sentence: first
sentence (a decimal point, or the period of an initial or abbreviation
— "U.S.", "Dr." per `text/is-abbrev.html` — ends none) → terminal
punctuation dropped → capped at 80 characters on a
word boundary with a trailing ellipsis. The return value is therefore
never longer than 81 characters unless `uncapped` is set. It does not
know about `text_format` at all — `text/heading-for.html` resolves
plain text once and passes the same resolved string into both its
capped and uncapped call, rather than each call re-deriving it.

Params (dict): `text` — plain text. `uncapped` — bool, default false;
skips the 80-character cap, for `text/heading-for.html`'s own promotion
test, which needs the full sentence, not a capped one, when deciding
whether a requirement's text is short enough to promote. Returns a
plain-text string.

Empty in, empty out. A caller that needs a guaranteed non-blank result —
an id-bearing heading under the Pagefind sub-result convention, say —
must supply its own placeholder.

Its reason to exist is headings: a requirement whose title lookup comes
up empty still needs a heading with real, distinct text, and the
requirement's own opening words beat a repeated "Requirement N"
placeholder for both accessible names and search sub-result titles.

`exampleSite/` is a minimal Hugo site (a local Hugo Module import of
this repo, see its `go.mod`) whose fixture nodes live in
`layouts/partials/fixture/requirements.html` (shared by `index.html` and
its Markdown twin `index.md`). It renders one `req-card.html` fixture
per `text_format` value, with representative `<sup>`/`<ul>` content in
the `"html"` fixture (a card and its child, so `text_format` threads
through both `req-card.html` and `req-child-item.html`), plus a `node.list`
fixture (one promoted, one not) and a `req-footnotes.html` call whose
markers resolve the fixture's own `<sup>` links. The
`build-fixture` job in `.github/workflows/notify-consumers.yml` builds
it on every push/PR and fails if the output contains `raw HTML
omitted` — that string only appears when `"html"`-formatted text gets
routed through `markdownify` instead of `safeHTML`, i.e. a
`text_format` threading regression. `dispatch` in the same workflow
depends on `build-fixture` and only runs on push, so this gate blocks a
bump PR from ever reaching a consumer, rather than catching the
regression after the fact. This is uni-theme's only build-time coverage
of the `"html"` path: no consumer in this repo ever sets it, so without
this fixture a regression here would only surface once a bump PR
reached scouting-u (uni-theme#24).

## Footnotes

`partials/req-footnotes.html` renders a badge/rank-level list of footnote
definitions as a real endnotes section — one `<section class="req-
footnotes">` call per page, not per-node. Params: `footnotes` — `[{marker,
text, text_format}, ...]`, required (renders nothing if empty/unset);
`heading` — optional visible section title, default `"Notes"`.

Each entry gets `id="fn-{marker}"`, so a consumer's own citation markup
(e.g. a bare `<sup>N</sup>` in some `node.text`, rewritten by the
consumer's own ingestion into `<sup><a href="#fn-N">N</a></sup>`) has
something real to link to. **All parsing, marker extraction, and
marker-to-definition matching is the consumer's job**, done before
calling this partial — same "no site-specific lookup inside the
partials" split as the node dict above. This partial never inspects
`node.text` for citation markers itself. Forward links only: no
`id="fnref-N"` back-reference on the citation side, since one footnote
can be cited from more than one requirement (an id there would be
duplicated across the page).

A footnote's own `text`/`text_format` render through `text/render.html`
exactly like a requirement's — a definition can itself contain HTML
(e.g. a nested `<ul>`).

```
partial "req-footnotes.html" (dict "footnotes" (slice
  (dict "marker" "2" "text" "…" "text_format" "html")
  (dict "marker" "3" "text" "…" "text_format" "html")
))
```

## Search page

`partials/search/page.html` renders the whole search page: a
`partials/page-head.html` band (breadcrumb, `<h1>`, description, and the
one search field, `.search__form.page-search`) inside
`<header class="search-header">`, then the `#search-results` region in
`.search-page__body`. All of it sits inside `#search`, which `search.ts`
reads. `partials/search/scripts.html` is the paired `footer-scripts`
partial that loads the built `assets/ts/search.ts`. A consumer's own
build step must produce `/pagefind/` (e.g. `bunx pagefind --site public`)
— that indexing step is not theme-owned.

**Pagefind's Default UI is not used.** `search.ts` renders results itself
against the raw Pagefind API (uni-theme#14), so `/pagefind/pagefind-ui.js`
is never loaded and no `.pagefind-ui__*` class exists on the page.

```
{{ define "main" }}
  {{ partial "search/page.html" (dict "page" . "description" "…" "awardLabel" "Merit Badge") }}
{{ end }}
{{ define "footer-scripts" }}
  {{ partial "search/scripts.html" . }}
{{ end }}
```

`page.html` params: `page`, `description`, and `awardLabel` are required
(`errorf` on any missing). `awardLabel` is the suffix appended to each
result's award title at render time — `"Hiking"` renders as `"Hiking
Merit Badge"` — so the suffix is never indexed and never has to be
repeated in content. `emblemPlaceholder` is an optional URL for the image
shown in an award's emblem rail when Pagefind has no `image` meta for
that page; omit it and the rail renders an empty tinted ground rather
than a broken image. `placeholder`, `zeroResults`, and `minQueryHint` are
optional UI copy, defaulting to `"Search..."` / `"No results found"` /
`"Type at least 3 characters to search."`. `unavailable` (optional UI
copy) is shown when `/pagefind/pagefind.js` cannot load (no index, or
offline). `title` (optional) replaces `$page.Title` as the `<h1>`. `minQueryHint` replaces
`zeroResults` while the field holds 1-2 characters, since Pagefind's
index isn't queried below `search.ts`'s own `MIN_QUERY_LENGTH` of 3 — an
empty field shows neither message.
`noResultsEvent` and `resultClickEvent` are optional Pirsch event names;
each is only fired by `search.ts` when its param is supplied, so a
consumer without Pirsch can omit both and get no analytics calls.
`pageSize` is an optional int — how many award panels render before the
"Load more" button appears, defaulting to 5. It is now theme-implemented
pagination over Pagefind's raw result list rather than a pass-through to
Pagefind's own UI; behavior is unchanged. Raise it when a consumer's
corpus can plausibly match more than 5 distinct pages on one query, so a
broad query doesn't hide real matches behind a click (scouting-u passes
7, one per rank). All optional params surface as `data-search-*`
attributes on `#search`. `mbu` passes its pre-extraction event values
(`merit-badge-search-no-results`, `merit-badge-search-result-click`) so
the Pirsch event taxonomy has never changed.

### Indexing conventions

A consumer's own requirement markup decides the quality of this display,
because `search.ts` reads Pagefind's index and nothing else. Five rules,
each of them found by reading live `pagefind.search()` output rather than
inferred from Pagefind's docs — the reasoning is recorded in
[ADR 0001](docs/adr/0001-pagefind-search-indexing-contract.md).

1. **The anchor id goes on the requirement's heading**, not on the
   wrapping `<li>`/`<article>`. Pagefind builds a sub-result per
   `id`-bearing heading; an id on the wrapper yields no sub-results at
   all. The id's text is the requirement path the tile renders.
2. **`data-pagefind-ignore` every non-prose span that renders before its
   own heading** — markers, number bubbles, rings, group eyebrows, mode
   pills. Pagefind attributes pre-heading text to the *previous* region,
   so an unignored span lands in the wrong requirement's excerpt (mbu#162).
3. **Scope the index with one `data-pagefind-body`** on the requirement
   list wrapper — not the whole page, not one per requirement. Page-level
   `data-pagefind-meta` outside it is still read.
4. **Index only award requirement pages.** The renderer treats one
   Pagefind result as one award panel, so any other indexed page renders
   as an award with no requirements. The search page itself carries no
   `data-pagefind-body`.
5. **No `data-pagefind-index-attrs`.** It inlines the named attributes'
   *values* into the indexed text; it is not a metadata-only mechanism.
   Keep the attributes for a consumer's own JS, drop the directive.

A doubled or foreign excerpt in the results is the symptom of rule 2 being
broken somewhere in the consumer's markup. The theme does not paper over
it — see the excerpt note below.

### Results display

Results group by Award: one `.award-result` panel per matching page, with
an emblem rail, the award title, and one `.requirement-result` tile per
matching Requirement. The panel as a whole is not a link — the emblem and
the award title point at the award page, and each requirement tile is its
own click target, pointing at that requirement's anchor.

Three things the renderer reads from a consumer's index, all governed by
the indexing conventions above:

- **`meta.title`** is the bare award name, with no label suffix. Adding
  the suffix in content would double-stamp it. Pagefind defaults it to
  the page's first `<h1>`, and a requirements page's `page-head.html`
  title reads "Camping Requirements", so set it explicitly outside the
  `data-pagefind-body` wrapper:
  `<span data-pagefind-meta="title" hidden>Camping</span>`. The element
  form takes the name as text, so a name with commas ("Signs, Signals,
  and Codes") needs no escaping, as it would in the comma-separated
  attribute form `data-pagefind-meta="title:…"`.
- **`sub_result.anchor.id` is the requirement path** (`2`, `2.a`,
  `4.option2`), shown as the tile's path prefix. An id that doesn't match
  that shape still renders its tile, just without a path.
- **`meta.image`** (via `data-pagefind-meta="image[src]"`) is the award
  emblem. Absent, `emblemPlaceholder` fills the rail.

Pagefind's sub-result excerpt begins with the heading's own text, so a
requirement whose heading comes from `partials/text/lead-sentence.html`
would otherwise render its title twice over. `search.ts` strips a leading
repeat of the title from the excerpt. When a requirement's whole body
*is* its lead sentence (a short, single-sentence requirement) both
repeats strip away to nothing; rather than showing no excerpt at all,
`search.ts` falls back to leaving one repeat standing, so the match stays
visible. A tile whose excerpt is still empty after that (a grouping
heading like "5 Hiking" that matched on title text alone, with no body of
its own) is dropped entirely whenever one of its own child requirements
is also in the result set — the assumption is that the child's tile
already carries the match. `search.ts` also moves a leading/trailing
punctuation character out of a Pagefind `<mark>` (e.g. `hammer,` renders
as `<mark>hammer</mark>,`) so only the matched word is highlighted. None
of this compensates for marker text leaking into an excerpt — that means
a `data-pagefind-ignore` is missing in the consumer's own markup.

`search.ts` sets `ranking.termSimilarity: 10` (Pagefind's default is 1.0)
on every consumer — not a per-consumer param. This demotes short
fuzzy-match noise (e.g. a query like "knives" against a corpus that only
has "knife" otherwise surfacing a 1-character "(k)" match) below genuine
matches when both are present in a result set. Because Pagefind's ranking
API re-scores results and never drops one, `search.ts` additionally
suppresses the entire result set when the best score falls below its own
`FUZZY_MATCH_FLOOR`, showing `zeroResults` instead — see uni-theme#5.

## Asset path collisions

When a theme-owned asset path (e.g. `assets/css/button.css`) and a
same-path file in the consuming site both exist, **the theme's file wins
silently** — there is no override mechanism. A consumer that needs
badge/site-specific variants must use a **different filename**
(e.g. `badge-view-transitions.css` in `mbu`, concatenated after
`view-transitions.css` in the critical-CSS pipeline) rather than shadowing the theme's path.

This is the opposite of `layouts/`: for templates and partials, the
**site wins over the theme** (standard Hugo precedence), which is what
makes the `theme/logo.html` override above possible.

`view-transitions.css` follows the same pattern: the theme's copy carries
the shared `@view-transition` opt-in and the requirement-preview↔guide
pairing (`req-num`/`req-title`/`req-text` transition
classes); `mbu`'s own badge-tile↔badge-page title pairing lives in its local
`badge-view-transitions.css`, concatenated after the theme's file in
`critical-css.html`.

## Versioning

No semver. `mbu` (and later `scouting-university`) pin `uni-theme` to a
commit via Go's pseudo-version. Every push to `uni-theme`'s `master`
branch opens a PR in each consumer bumping the pin, with the range of new
`uni-theme` commits as the PR body — that changelog, not a version
number, is what a reviewer should read before merging. A bump PR must
re-run `hugo mod vendor`, not just bump `go.mod`/`go.sum` — a stale
`hugo/_vendor` silently builds the old CSS with no error.
