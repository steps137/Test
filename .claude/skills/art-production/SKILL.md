---
name: art-production
description: "Produce renderer-ready 2D assets and state manifests against an Asset Contract. Use for assigned art creation; not independent acceptance of your own assets or generic UI design."
---

# Production 2D art assets

Use this skill when visual references must become renderer-ready 2D assets for a game, browser application, presentation, or animated character. The goal is not merely a good standalone image: the output must remain consistent, composable, inspectable, and compatible with an explicit Asset Contract.

## Asset Contract first

Before producing a state set, establish the relevant contract:

```text
Goal / asset set
Master visual reference
Owned output paths
Canvas and coordinate system
Character/object origin and anchors
Layer order
Required states/variants
Regions allowed to change
Regions that must remain stable
Transparency/mask requirements
Output formats and dimensions
Naming convention
Manifest/schema requirements
QA deliverables
Escalation conditions
Completion criteria
```

Do not silently change this interface because another crop, anchor, state name, or format is artistically convenient. Return an Asset Contract Change Request when the renderer contract must change.

## One visual source of truth

For related character states, use one neutral/master reference and controlled edits. Independently generating every emotion or viseme is unsafe because camera, head scale, facial identity, lighting, hair, and shoulders may drift. Unchanged regions should remain geometrically stable across states as far as the production method allows.

Keep the original/reference material under the project's source/reference asset area. Preserve enough provenance to reproduce or revise the asset set later when practical.

## Layered character assets

For a mostly static 2D speaker/character, prefer separation such as:

```text
background
environment / set
character base
emotion/cheek overlays
eyes / eyelids
brows
mouth / viseme patch
foreground
```

Not every project needs every layer. Minimize layers while keeping the states that must animate independently.

For replaceable backgrounds, the background must not be baked into the character layer. A clean background plate must reconstruct the area hidden by the character when necessary.

## Facial states and visemes

Use a neutral master face. Keep eye, brow, emotion, and mouth state families independent when the renderer is expected to mix them. Mouth patches should normally include enough surrounding skin/chin area and a soft mask to avoid a "sticker lips" appearance. Open-mouth states may require explicitly authored teeth, tongue, and oral cavity content that does not exist in a closed-mouth reference.

All variants in one family should use the same canvas, coordinate system, anchor, and nominal placement. Do not auto-crop individual variants unless the manifest explicitly records and the renderer supports per-state offsets.

## Formats and alpha

Use lossless RGBA PNG for masters/intermediate assets unless the project contract specifies another source format. Runtime WebP/PNG/atlas output may be generated later when validated against quality and browser support requirements. Preserve straight/premultiplied-alpha expectations consistently with the renderer. Check translucent hair edges and soft masks for color fringes against both light and dark backgrounds.

## Manifest

When requested, provide a machine-readable manifest that maps stable logical IDs to files and renderer metadata such as dimensions, anchors, masks, layer order, and state groups. Follow the project's schema; do not invent a new schema silently.

## Visual QA

Provide compact evidence instead of forcing reviewers to open dozens of files:

- one contact sheet for each meaningful state family;
- representative composites on the target background plus at least one contrasting background when alpha edges matter;
- checks for identity/geometry drift, seams, mask halos, clipping, incorrect anchors, and inconsistent lighting;
- list any state that required a compromise or contract change.

Large asset sets should live in their normal asset directory. Reports should link to the directory and embed only representative images/contact sheets.

## Tool honesty

If the environment cannot perform the required image generation/editing, do not claim generated output. Produce the parts that can be completed reliably (contract, masks/crops/scripts/manifest/QA plan) and return a concise Generation Request identifying the missing operation.
