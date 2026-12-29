# Bug report

## GMS-001 — Clearing filters drops keyboard focus

| Field       | Details                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Bug ID      | GMS-001                                                                                                                       |
| Environment | Chrome 159.0.8154.112 on Linux, driven by Playwright. Vite at `http://localhost:5173` and Express at `http://localhost:3001`. |
| Severity    | Medium. Keyboard users lose their focus location after resetting a search.                                                    |
| Priority    | High. The reset action is part of a required workflow.                                                                        |

### Steps to reproduce

1. Open the directory and wait for providers to load.
2. Select **IT Services** and type `zz-no-provider` in **Search providers**.
3. Focus **Clear filters** with the keyboard and press Enter.
4. Inspect the focused element after the list updates.

### Expected behavior

The filters reset, the ten cards return, and focus moves to **Search providers** so the user can start another search.

### Actual behavior

The cards returned and both filters reset. The cleared state removed the button from the page, and Chrome reported `document.activeElement` as `BODY`.

### Resolution

The reset handler now focuses the search input through a React ref. The search field stays mounted throughout the reset.

### Retest status

Pass. Codex repeated the same empty search and activated **Clear filters** with Enter. The browser reported the search `INPUT` as the focused element, both filter values reset, and all ten cards returned.
