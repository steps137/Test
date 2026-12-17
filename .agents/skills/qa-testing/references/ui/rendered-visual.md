# ui/rendered-visual

Choose checkpoints by visual requirements, not interaction count. Inspect target viewports/themes and loading/error/empty/focus states. Use screenshots for typography, hierarchy, clipping and overlap; record viewport, device scale and font readiness. Pixel differences need interpretation, not automatic defect claims.

## Comparative and spatial passes

Compare all visible members of each affected family, not just each control independently: frame height/width, baseline, padding, icon placement, border/shape, spacing/alignment and states. Check visible geometry separately from hit targets. An outlier needs a finding or explicit design rationale; do not impose pixel-perfect equality on different visual roles.

At representative states scan top to bottom (app bar, primary/secondary controls, content, bottom/keyboard boundary) and left to right (common lines, columns, baselines, spacing, wraps, clipping/ellipsis). Ask whether an element consumes a separate row or deviates from its family without purpose. Use realistic/long data, relevant narrow/wide layouts and font scaling; avoid an unsupported full cross-product.

If the contract is satisfied but space usage or internal consistency is clearly problematic, report a contract-consistent usability finding to Chair/designer. Do not silently rewrite accepted product choices. Record target platform, revision/build, viewport/device scale, font scale, theme and evidence limitations. Browser/desktop imitation does not certify native Android. Temporal keyboard behavior requires native-input observation; a static image is insufficient.

For original user defects follow [bug closure](../bug-closure.md); status issue separately from task/test, use final-artifact original gesture evidence and affected neighboring regression; static visual correctness does not close a dynamic UX defect.
