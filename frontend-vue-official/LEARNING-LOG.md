# Week 3 Day 3 — Learning Log

## AI Review Journal

| Field | Entry |
|---|---|
| Date | 2026-12-07 |
| Task | CategoryFilter.vue |
| My prompt | Goal + context + contract + constraints |
| What AI got wrong | It checked that categories was an Array but did not check that every item was a string |
| How I found out | I compared the prop validation with the component contract |
| Next time I will | Check both the data type and the contents of props |

## Three-Line Learning Log

- Learned: How to create a Vue component with props and events.
- Confused: How to validate every item inside an Array prop.
- AI helped or failed: AI created the dropdown correctly, but I had to improve its prop validation.

- Vue documentation check: Custom prop validators can check prop values. Vue shows a Console warning when validation fails in development.