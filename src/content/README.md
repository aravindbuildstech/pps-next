# Site copy

Every word on the marketing pages lives in this folder, one file per page. The page files in `src/app/` only handle layout. To change copy, edit the strings here. You don't need to touch any React code.

| File | Page |
|---|---|
| `home.ts` | `/` |
| `about.ts` | `/about` |
| `contact.ts` | `/contact` |
| `rentals.ts` | `/rentals` |
| `asset-management.ts` | `/asset-management` |
| `commissioning-bundle.ts` | `/commissioning-bundle` |
| `liquid-heat-bank.ts` | `/liquid-heat-bank` |
| `lhb-one-pager.ts` | `/lhb-one-pager` |
| `case-study.ts` | `/case-study` |
| `shared.ts` | Footer, company address and email, "Related pages" cards, 404 page |

Not here: leader bios (`src/lib/leaders.ts`), equipment specs (`src/lib/units.ts`), the Services menu (`src/lib/site.ts`), form labels (`src/components/contact/`), and the accessibility statement (`src/lib/a11y-report.ts`).

## Editing

- Change the text between the quotes. Keep the quotes, the commas, and the field names (`title:`, `text:` and so on).
- Lists (`items: [ ... ]`) can grow or shrink. Most layouts adapt. Some are designed for a set number of items, such as three columns or four steps. If you change the count, check the preview on desktop and phone.
- Some fields say what they are for in a comment above them, such as "Three lines on desktop". Follow it.
- An apostrophe inside double quotes is fine: `"We'll call you"`.
- `npm run typecheck` tells you if a file is broken, for example a missing quote or comma, or a renamed field.

## Markup

Plain text works as is. This short markup covers the rest:

| Write | You get |
|---|---|
| `Liquid Heat Bank™` | The product name with its small ™, kept on one line. **Always ™, never ®.** |
| `[label](/path)` | A link. Links that start with `http` open in a new tab. |
| `==text==` | Highlighted text: red in headlines and other spots the design supports. |
| `NO~x~` | Subscript (NOₓ). |
| `\n` | A line break inside a heading. |
| `{verify}` | A "Verify" tag next to a fact that still needs checking. Only visible in review mode (`?review=1`). |
| `{review:text}` | Text shown only in review mode. |
| `{tag:text}` | A yellow placeholder tag, only in review mode. |
| `{lhb:text}` | Text shown only while the Liquid Heat Bank™ is live (`LHB_LIVE` in `src/lib/flags.ts`). |

Items with `lhb: true` (cards, links, tabs) are hidden until the Liquid Heat Bank™ launches.

Don't put HTML tags in content. The tests reject it.

## Checks

`npm test` includes content rules (see `tests/content.spec.ts`). It fails on a Liquid Heat Bank without ™, an unclosed `==`, unbalanced `{ }`, unknown markup, a space inside a link URL, or HTML in copy. It also checks that every internal link on the site resolves.
