# Website skills for Codex

## Recommended first: frontend-design

Official source: https://github.com/anthropics/skills/tree/main/skills/frontend-design

This instruction-based skill helps with visual direction, typography, composition, and reviewing generic design choices. It can be used with Codex; it does not require switching your website to a different framework.

Ask Codex:

> Use skill-installer to install https://github.com/anthropics/skills/tree/main/skills/frontend-design

The installer places the folder at `C:\Users\Gerrard\.codex\skills\frontend-design\`, containing `SKILL.md` and any bundled resources. It becomes available on your next turn; if it is not listed, restart Codex. Then request it by name, for example:

> Use frontend-design to refine this Rantau UK mockup. Keep all content unchanged. Keep our Malaysian navy and gold identity. Compare desktop and mobile screenshots, and correct the weakest parts.

The frontend-design skill is now installed and was used for the second design pass. See DESIGN.md for the direction and review notes.

## Useful companions

- Your existing Figma skills: useful when you have a specific design or want a deliberate visual specification.
- Your existing computer-use skill: inspect responsive layouts, keyboard interaction, and forms in the browser.
- Your existing imagegen skill: create original illustrations when stock images do not express the organisation's identity.
- Playwright / playwright-interactive from the Codex skill catalog: useful for repeatable browser checks. They are optional; browser checking is already available in this session.

## Where to find more

- Official Anthropic skills: https://github.com/anthropics/skills
- Current OpenAI plugin examples: https://github.com/openai/plugins
- Codex plugin and skill instructions: https://developers.openai.com/codex/plugins/
- Use `skill-installer` to list the currently available catalog, or give it the GitHub URL of a specific skill folder.

A skill improves the design process, but the strongest results still need real subject matter, good imagery, careful spacing, accessible contrast, and a visual review at actual mobile and desktop sizes. Start with one design skill rather than installing several overlapping ones.
