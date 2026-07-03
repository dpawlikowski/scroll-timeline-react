## Summary of Changes

<!-- Describe what this PR does and why. Link to the related issue if applicable. -->
<!-- Example: Fixes #42 — resolves a bug where useViewTimeline's fallback path didn't recalculate progress after a resize event. -->

Fixes #

---

## Type of Change

<!-- Check all that apply. -->

- [ ] 🐛 Bug fix (non-breaking change that fixes an issue)
- [ ] ✨ New feature (non-breaking change that adds functionality)
- [ ] 📖 Documentation update (README, JSDoc, CHANGELOG, etc.)
- [ ] ♻️ Refactor (code improvement with no functional change)
- [ ] 🧪 Test (adding or improving tests with no production code change)
- [ ] ⚠️ Breaking change (fix or feature that causes existing behavior to change)

---

## Checklist

<!-- Ensure all items are checked before requesting review. -->

- [ ] Tests are added or updated to cover the change.
- [ ] All existing tests pass (`npm test`).
- [ ] TypeScript types are updated (interfaces, JSDoc, return types).
- [ ] Documentation is updated (`README.md`, API table, code examples where relevant).
- [ ] `CHANGELOG.md` has been updated under `[Unreleased]`.
- [ ] `npm run lint` passes with zero errors.
- [ ] `npm run build` succeeds.
- [ ] This change does **not** introduce breaking changes (or it is marked as a breaking change above and migration instructions are provided below).
- [ ] No `scroll` event listeners are added to the **native path** (unless `trackProgress: true` is explicitly set by the user).

---

## Screenshots / Demo

<!-- If this PR includes a visual change, add a screenshot, GIF, or video. -->

---

## Migration Guide (Breaking Changes Only)

<!-- If this is a breaking change, describe what users need to update in their code. -->
