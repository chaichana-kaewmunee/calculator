# Release Checklist

## Required verification

- [ ] `bun install`
- [ ] `bun run typecheck`
- [ ] `bun run lint`
- [ ] `bun run test`
- [ ] `bun run build`
- [ ] `bun run test:e2e`
- [ ] `bun run format:check`
- [ ] Production preview responds successfully
- [ ] Desktop and mobile behavior reviewed
- [ ] Corrupted browser storage reviewed

## Known limitations

- No arbitrary-precision calculation engine
- 12 significant-digit rounding policy
- History limited to 50 records
- Clipboard requires browser permission
- Full dependency vulnerability audit remains external
- No browser compatibility matrix has been independently completed

## Release decision

Release approval requires an explicit Owner decision after reviewing the final evidence.
