# Release Checklist

## Required verification

- [x] `bun install`
- [x] `bun run typecheck`
- [x] `bun run lint`
- [x] `bun run test`
- [x] `bun run build`
- [x] `bun run test:e2e`
- [x] `bun run format:check`
- [x] Production preview responds successfully
- [x] Desktop and mobile behavior reviewed
- [x] Corrupted browser storage reviewed

## Known limitations

- No arbitrary-precision calculation engine
- 12 significant-digit rounding policy
- History limited to 50 records
- Clipboard requires browser permission
- Full dependency vulnerability audit remains external
- No browser compatibility matrix has been independently completed

## Release decision

Release approval requires an explicit Owner decision after reviewing the final evidence.

Approved: Owner
Approval date: 2026-11-28
