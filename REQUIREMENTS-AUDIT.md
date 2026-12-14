# WEB '26 requirements audit

> Follow-up: the three missing details and exact JSON footer text have now been added to the local mockup and verified in the browser. The original audit findings below describe the pre-fix state. Design and animated counters are retained. Build and lint pass; About and Festival fit at 320px. Deployment, sponsor follows and submission remain outstanding. Nothing has been pushed.


Reviewed against the user's briefing recap, `C:/Users/Gerrard/Downloads/content (1).json`, the current local mockup, and the public GitHub Pages website. No website files were changed during this audit.

## Result: not fully submission-ready

The local JSON is structurally identical to the downloaded official JSON (v2.1). The five required sections render. The public website is live, but it is still the old design and does not show the exact required fictional-organisation label.

## Content coverage

Present in the mockup:

- About introduction, organisation name, founding year, description, meaning, 5 facts and 7 chapters.
- All 8 history milestones.
- Vision, mission, all 4 commitments and all 3 values.
- Committee term and introduction; all 8 members, roles, hometowns, UK bases, biographies and expandable quotes.
- Festival name, tagline, dates, UK timezone, hours, fictional venue and description; all 4 past-event figures and all 5 highlights.
- Both programme days and all 11 scheduled items (Sunday is available using the second tab).
- All 4 ticket types/prices and festival calls to action.
- Optional community stories and involvement options.
- Contact values and demo social handles.

Missing from rendered content, despite existing in JSON:

1. `about.full_name_malay`: Rangkaian Anak Rantau Malaysia UK.
2. `about.based_in`: London, with chapters across the UK.
3. `flagship_event.edition`: 27th edition.

Wording mismatch:

4. `footer.text` is replaced by a hardcoded paraphrase. The supplied text is: © 2027 Rantau UK — a fictional organisation created for the WEB '26 hackathon. Demo content only.

Metadata, field descriptions, image/avatar prompt suggestions, icon hints and optional brand suggestions are instructions/supporting data rather than visitor copy. Dates and CTA destinations are represented by readable dates and working application routes; raw JSON keys and ISO strings do not need to be printed.

## Requirements matrix

| Requirement | Finding |
| --- | --- |
| Follow @bpn.uke, @ames.officials, @swarif.ai | Not verified. This is a participant/account requirement, not a website feature. No follow actions were performed. |
| Responsive website | All 8 local routes checked at 1440px, 390px and 320px: no horizontal overflow, page headings and demo label present. Earlier interaction checks covered menus, forms, quotes and programme tabs. |
| All provided content | Needs the three missing details and exact footer copy listed above. |
| Five required sections | Present in both local and public websites. |
| Visible fictional label | Local passes. Public fails the exact required label check on Home and all five required section routes. Public currently says 'example content' instead. |
| Frontend only | Pass: Vite/React static build, no backend or database integration found. Forms prevent submission, reset entries and show local success states. Only theme preference is persisted in localStorage. |
| Social links | Local passes: all four demo social links have href='#'. |
| Fictional venue | Local passes: illustrated venue, no embedded real map. |
| Live website | Public URL loads: https://alvintankhaijian.github.io/web2026/ . Latest local mockup is not deployed there. localhost is not an acceptable public submission link. |
| Submission / final commit | Not submitted or verified by this audit. The current design branch remains local. |
| Animation / optimization | Animated counters and countdown retained, reduced-motion handling in counter code. Production build and lint pass. Main production JS is about 100.3 kB gzipped and CSS about 10.0 kB gzipped. Lighthouse scores were not measured. External skyline image and fonts remain network dependencies. |

## Submission timing

The official Google Form displays: Deadline: 14 December 2026, 23:59 UK time. This is 15 December 2026, 07:59 Asia/Kuala_Lumpur.

One submission per team. Only page 1 was read; the form was not filled or submitted. The later pages were not inspected because required personal fields precede them.

Submission form: https://docs.google.com/forms/d/e/1FAIpQLSe4e4FQhxuiRm8XiygIANQi-SG0isrhXdZVVk7jslttDvzz5g/viewform

## Before submission

Add the three missing JSON details and bind the footer to the provided text. Then publish the approved mockup, verify the exact public URL and demo label again, confirm the sponsor follows, and submit the live link before the deadline. No push, deployment, follows or form submission were performed in this audit.
