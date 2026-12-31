---
description: "Open the Academy: what it is, the four learning paths, and where to begin"
argument-hint: "[de|en|es]"
---

Introduce the StudioMeyer Academy and get the reader moving.

1. Call `academy_start` on the `studiomeyer-academy` MCP server for the four learning paths. Pass `locale` if `$ARGUMENTS` names one of `de`, `en`, `es`.
2. Call `academy_path` with the `pathId` of the path that fits someone starting today.
3. Say back, in the reader's language and in your own words: what the Academy is, what the four paths cover, and which one to begin with.
4. Name one concrete first lesson and offer to open it with `/academy-lesson`.

Do not invent lessons, paths or recipe names. Everything comes from the two calls above.
