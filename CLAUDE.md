# weekly-grocery-agent

A prototype where an agent plans a week of meals and shops for them at Rewe.
The user reviews and approves the plan before anything is bought.

**Never buy anything, or build a path that can, without the user's explicit approval in the app.**

## Stack

- Next.js (App Router, pages live in `app/`)
- TypeScript
- Tailwind CSS

This Next.js version may differ from what you know. Follow the notes in @AGENTS.md.

## Commands

- `npm run dev`: run the app at http://localhost:3000
- `npm run lint`: check the code for common mistakes
- `npm run build`: check that the production version builds

## Working rules

I'm a product designer learning to code.

- **Explain changes in plain words.** Say what changed and why. If a technical term is needed, explain it briefly.
- **Make small changes.** Do one thing at a time. Split bigger work into steps.
- **Use a branch per feature.** Start each one from an up-to-date `main`. Don't commit directly to `main`.
- **Always show me the diff before committing.** Then wait for my OK.

## Privacy and security

- Never put passwords, API keys or personal data in the repo. This includes Rewe logins, addresses, payment details and real order history.
- Keep secrets in `.env.local`, which git ignores.
- Use made-up data for examples and tests.

## Design rules

> **TO FILL IN (Karolin).** Anything still marked `[TODO]` is undecided: ask me, don't guess.

- **Design principles:** Timeless and minimal, with bold, large food photography as the hero.
  - The interface stays monochrome so the photos carry the colour.
- **Colours:** Black, white and soft greys only.
  - White background, near-black text.
  - Black for primary actions, such as Approve.
  - Grey as the accent.
  - Show agent states with icons, labels and font weight instead of colour. Functional colours may be added later.
  - No decorative colours, gradients or heavy shadows.
- **Photography:** Large, bold, free-licence photos.
- **Typography:** Geist throughout, no other typefaces.
  - Headlines are larger and bolder. Body text is regular.
  - Hierarchy comes from size and weight only.
- **Spacing and layout:** Airy, with generous white space and 48px between sections.
  - The weekly view shows 2–3 recipes, each as a large photo card with 4 portions.
  - Use compact rows only in the shopping list and basket.
- **Components:**
  - **Corners:** Rounded everywhere, always 12px (`rounded-base`).
  - **Primary button:** Solid black with white text.
  - **Secondary button:** Outlined in black.
  - **Meal card:** Large photo as the hero. The state is shown with an icon, a label and font weight, never colour.
  - **While the agent is working:** Show a status line instead of a card. A meal card only exists once a meal has been picked.
  - **Everything else:** [TODO]
- **Review and approve flow:** Two clear steps.
  1. Approve the recipes.
  2. Approve the basket and price.
  - Nothing is bought until the second approval.
  - The user can go back and change the recipes at any point. If they do, the basket and price need approving again.
- **Tone of voice:** Calm and practical. Short, clear and factual.
  - Example: "Your week is ready. 3 recipes, 23 items, about €64. Review it before anything is ordered."
- **App language:** English
- **Accessibility:** [TODO]
- **Mobile and desktop:** [TODO]
- **Figma file:** [TODO]
