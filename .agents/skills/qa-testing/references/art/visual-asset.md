# Visual asset testing

Use after creating or changing a related family of production assets.

Check at least the contract-relevant items:

- canvas/dimensions and coordinate system;
- anchors/origins and layer order;
- filenames, logical state IDs, and manifest mapping;
- transparency, alpha edges, clipping, seams, masks, and halos;
- stable geometry/identity/camera across related states;
- lighting/style consistency and background separation;
- representative composites in the target renderer/background;
- any state-specific compromise or contract exception.

Prefer contact sheets and representative composites as compact QA evidence. Each finding should identify severity, exact asset/state, evidence, expected condition, and verification. Do not silently fix a contract/schema defect as an art tweak.
