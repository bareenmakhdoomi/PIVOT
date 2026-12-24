# PIVOT UI decision record (STRY0015751)

Status: proposed for platform owner approval
Owner: Bareen Makhdoomi
Scope: x_enno_pivot

## Decision

1. **One SDK UI page.** The PIVOT workspace is a single UI page built with the ServiceNow SDK (`x_enno_pivot_workspace.do`). It is written in TypeScript and plain JavaScript modules under `src/client` and does not use React. The same sources are also built into the PIVOT Service Portal widget (`/x_enno_pivot`), so there is one code base and both entry points look and work the same.
2. **Opened from PIVOT > Workspace.** The Workspace module in the PIVOT application menu opens the page. All views (Dashboard, Analytics Studio, Element Map, Capability Library, Value & Opportunities, Roadmap, Assessments, Reports, Settings and Help & Support) live inside it. Links use `?view=<name>`.
3. **All data comes through the PIVOT REST API.** The page reads its data from `/api/x_enno_pivot/v1/workspace` and sends every change to the action endpoint. The server applies the PIVOT ACLs and roles (`GlideRecordSecure`). A user without a PIVOT role gets 403 and the page shows "You do not have access to PIVOT".
4. **No client-side GlideRecord.** The client code has no `GlideRecord`, `GlideAjax` or `g_form` calls. The STRY0015752–5758 ATF test checks the deployed UI script.
5. **Platform lists are for admins only.** The PIVOT menu modules after Workspace and My Opportunities are admin-only. They are kept for data maintenance and troubleshooting, not for daily use.
6. **Design.** The page follows the approved Concept 27 design. Colours, spacing and radius come from the design tokens in `src/client/pivot/styles.js` (`:root`). Charts read the same tokens.

## Difference from the story text

The story says "SDK UI page (React)". The page is an SDK UI page without React. This keeps the bundle small and lets the same modules run in Service Portal. The platform owner should confirm this when approving.

## Approval

| Role | Name | Date | Decision |
|---|---|---|---|
| Platform owner | | | |
