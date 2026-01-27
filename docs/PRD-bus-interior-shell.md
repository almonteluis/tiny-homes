# PRD: Bus Interior Shell (School Bus 3D Visualization)

## Overview

When a user selects **School Bus** as their house type, render a translucent 3D bus shell around the design grid so the user feels like they're designing inside a real gutted bus. The roof is removed (cutaway) so the user can look down into the interior from the existing orbit camera controls.

## Goals

- Make the School Bus option feel distinct and immersive vs. a flat grid
- Provide spatial context (walls, windows, wheel wells, driver area) that grounds the design experience
- Keep it low-fi: simplified geometry that reads as "bus", not photorealistic
- Zero impact on existing grid interaction (drawing, furniture placement, etc.)

## Non-Goals

- Shells for Shipping Container or Tiny Cabin (future scope)
- Animated roof open/close toggle
- Photorealistic materials or PBR textures
- Interior structural details (ribs, ceiling supports)

---

## Design Spec

### Dimensions

The bus shell wraps the existing School Bus grid:

| Property     | Value                          |
| ------------ | ------------------------------ |
| Grid         | 35 x 8 cells (1 cell = 1 ft)   |
| Shell length | 35 ft (X axis)                 |
| Shell width  | 8 ft (Z axis)                  |
| Wall height  | ~6 ft (Y axis)                 |
| Floor        | Y = 0 (shared with grid plane) |
| Roof         | None (cutaway)                 |

### Coordinate Mapping

```
Grid X  ->  Three.js X  (0 to 35)
Grid Y  ->  Three.js Z  (0 to 8)
Height  ->  Three.js Y  (0 to ~6)
```

The shell is centered on the grid: origin at `(0, 0, 0)`, extends to `(35, 6, 8)`.

### Geometry (Medium Detail)

| Element               | Geometry Description                                                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Side walls (x2)**   | Flat planes or thin boxes along Z=0 and Z=8, full length (35ft), 6ft tall. Slight outward bow (bus profile) via curve or just flat.                                                  |
| **Rear wall**         | Flat plane at X=35, full width (8ft), 6ft tall. Flat top, slight rounded corners.                                                                                                    |
| **Front wall / nose** | Rounded/tapered shape at X=0. Represents the bus front end. Includes windshield cutout outline (unfilled).                                                                           |
| **Wheel arches (x4)** | Semicircle or rounded box cutouts in the side walls at the blocked-cell positions: front wheels at X=6-9, rear wheels at X=28-31. Arch radius ~1.5ft.                                |
| **Window outlines**   | Rectangular cutout outlines along both side walls, evenly spaced (~every 3ft from X=4 to X=34). Not actual holes in geometry — just painted/outlined rectangles on the wall surface. |
| **Door opening**      | A gap or outlined rectangle on the right side wall (Z=8) near the front (X=2-4), representing the bus entry door.                                                                    |
| **Driver bulkhead**   | A partial interior wall at X=4, height 6ft, width 8ft, marking where the driver area ends and livable space begins. Matches the blocked area boundary.                               |
| **Floor edge trim**   | Optional thin border strip around the perimeter at Y=0 to visually anchor the shell to the grid.                                                                                     |

### Material

| Property    | Value                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------- |
| Type        | `MeshPhysicalMaterial` (Three.js built-in)                                                  |
| Color       | School bus yellow `#F5A623` (muted/desaturated to fit design system) or warm sand `#D4A96A` |
| Opacity     | 0.15 - 0.25                                                                                 |
| Transparent | `true`                                                                                      |
| Side        | `THREE.DoubleSide`                                                                          |
| Metalness   | 0                                                                                           |
| Roughness   | 0.4                                                                                         |
| Depth write | `false` (prevents z-fighting with grid cells)                                               |

> **Note:** Considered `MeshTransmissionMaterial` from drei for realistic glass-like translucency, but `MeshPhysicalMaterial` with simple opacity is cheaper to render and fits the low-fi aesthetic better. Can upgrade later if needed.

### Visual Style

- Translucent at all times — no fade on zoom
- Should feel like a **ghosted architectural overlay**, not a solid object
- Window outlines rendered as slightly more opaque rectangles or thin line geometry on the walls
- Wheel arches as darker-shaded regions or actual geometry cutouts
- No shadows cast by the shell (would darken the grid)
- Shell does NOT receive pointer events — all clicks pass through to the grid

### Interaction

- **No interaction** with the shell itself. `raycast` disabled on all shell meshes.
- Shell is purely visual context.
- Existing orbit controls, grid drawing, and furniture placement remain unchanged.

---

## Architecture

### New Files

```
src/components/canvas/BusShell.tsx    # Main shell component (Three.js geometry)
```

### Modified Files

```
src/components/canvas/Scene.tsx       # Conditionally render <BusShell /> when houseType === 'bus'
```

### Component: `<BusShell />`

```tsx
// Renders inside the <Canvas> as a sibling to <Grid />
// Props: gridWidth (35), gridHeight (8), wallHeight (6)
// All meshes use shared translucent material
// All meshes have raycast={null} to allow click-through

<group>
  {/* Left wall (Z=0) */}
  <mesh position={[17.5, 3, 0]} raycast={() => null}>
    <planeGeometry args={[35, 6]} />
    <meshPhysicalMaterial {...shellMaterial} />
  </mesh>

  {/* Right wall (Z=8) */}
  {/* Rear wall (X=35) */}
  {/* Front nose (X=0, shaped) */}
  {/* Wheel arch cutouts */}
  {/* Window outlines (line geometry) */}
  {/* Driver bulkhead (X=4) */}
</group>
```

### Rendering Order

In `Scene.tsx`, the bus shell renders **before** the grid and furniture so translucent geometry appears behind opaque objects:

```tsx
<SceneContent>
  {houseType === 'bus' && <BusShell />}   {/* NEW */}
  <Grid />
  {furniture.map(f => <Furniture3D ... />)}
  <MathChallenge3D />
  <BlueprintLabels />
</SceneContent>
```

### State

No new state required. The shell is purely derived from:

- `designStore.houseType` (to conditionally render)
- `houseTypes.ts` constants (grid dimensions, blocked areas for wheel positions)

---

## Implementation Plan

### Phase 1: Basic Shell (MVP)

1. Create `BusShell.tsx` with side walls, rear wall, front wall, and driver bulkhead as flat planes
2. Apply translucent material
3. Conditionally render in `Scene.tsx`
4. Disable raycasting on all shell meshes
5. Verify grid interaction is unaffected

### Phase 2: Medium Detail

6. Add wheel arch geometry (semicircle cutouts or overlays)
7. Add window outline rectangles along side walls
8. Add door opening outline on right wall
9. Shape the front end (tapered/rounded nose)

### Phase 3: Polish

10. Fine-tune opacity, color to match design system
11. Add subtle edge lines (wireframe overlay or `<Edges />` from drei) for drafting aesthetic
12. Performance test on mobile
13. Ensure shadow plane still works correctly beneath

---

## Asset Sources

### Option A: Procedural Geometry (Recommended)

Build the shell entirely from Three.js primitives (`PlaneGeometry`, `BoxGeometry`, `ExtrudeGeometry`, `Shape`). This is the recommended approach because:

- No external asset dependencies or licensing concerns
- Full control over geometry to match the exact 35x8 grid
- Easy to adjust dimensions if grid config changes
- Consistent with existing codebase (Grid.tsx, Furniture3D.tsx fallbacks all use primitives)
- Smallest bundle size impact

### Option B: Pre-made 3D Models (Reference / Future)

If upgrading to higher fidelity later, these free models can be used:

| Source     | Model                              | Format   | License    | Link                                                                                                                |
| ---------- | ---------------------------------- | -------- | ---------- | ------------------------------------------------------------------------------------------------------------------- |
| Poly Pizza | "School Bus" by Kyle Li            | GLTF/OBJ | CC-BY      | [poly.pizza/m/2_1dZHNPJqJ](https://poly.pizza/m/2_1dZHNPJqJ)                                                        |
| Sketchfab  | "School Bus Conversion" by Steun   | GLTF/GLB | CC-BY      | [sketchfab.com/...21b7e85f](https://sketchfab.com/3d-models/school-bus-conversion-21b7e85f54024a6888bb168f21bbb2e1) |
| Sketchfab  | "FREE SCHOOL BUS" by bijuekuttappu | GLTF/GLB | CC-BY      | [sketchfab.com/...05f6e786](https://sketchfab.com/3d-models/free-school-bus-05f6e7861e8e4e7d86ad0ca67d9673c0)       |
| Sketchfab  | "School Bus" by Jay0123            | GLTF/GLB | Check page | [sketchfab.com/...9fd02ae2](https://sketchfab.com/3d-models/school-bus-9fd02ae207d340d08f00d28cf233982c)            |
| Free3D     | Various bus models                 | OBJ      | Varies     | [free3d.com/3d-models/bus](https://free3d.com/3d-models/bus)                                                        |
| TurboSquid | Free school bus collection         | FBX/OBJ  | RF varies  | [turbosquid.com/.../free/school-bus](https://www.turbosquid.com/Search/3D-Models/free/school-bus)                   |

**For conversion/skoolie reference:**
| Source | Model | License | Link |
|--------|-------|---------|------|
| Sketchfab | "School Bus Conversion" by Steun (interior layout) | CC-BY | [sketchfab.com/...21b7e85f](https://sketchfab.com/3d-models/school-bus-conversion-21b7e85f54024a6888bb168f21bbb2e1) |
| Sketchfab | "School Bus Interior" by ClaasKuhnen (3D scan) | CC-BY-NC-SA | [sketchfab.com/...11c2855a](https://sketchfab.com/3d-models/school-bus-interior-11c2855a5f9d4c5dbdfdd8760ff227f8) |
| Ian Robinson | Open-source bus model (Thomas Bus dims) | Open source | [ianrobinson.net/...](https://ianrobinson.net/3d-modeling-school-bus-conversion/) |

### Translucency Implementation References

| Resource                               | Link                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Three.js `MeshPhysicalMaterial` docs   | [threejs.org/docs/.../MeshPhysicalMaterial](https://threejs.org/docs/api/en/materials/MeshPhysicalMaterial.html)                      |
| Drei `MeshTransmissionMaterial`        | [drei.docs.pmnd.rs/.../mesh-transmission-material](https://drei.docs.pmnd.rs/shaders/mesh-transmission-material)                      |
| Codrops: Transparent Glass in Three.js | [tympanus.net/codrops/...](https://tympanus.net/codrops/2021/10/27/creating-the-effect-of-transparent-glass-and-plastic-in-three-js/) |
| R3F Loading Models                     | [r3f.docs.pmnd.rs/tutorials/loading-models](https://r3f.docs.pmnd.rs/tutorials/loading-models)                                        |

### Created Assets (Ready for Wiring)

The following assets have been procedurally generated and are ready to be integrated:

| Asset           | Path                                         | Description                                              |
| --------------- | -------------------------------------------- | -------------------------------------------------------- |
| **Bus Shell**   | `public/assets/furniture/OBJ/BusShell.obj`   | Main shell geometry (walls, cutouts, nose).              |
| **Bus Windows** | `public/assets/furniture/OBJ/BusWindows.obj` | Window outline geometry (for separate material/opacity). |

**Status:** Assets are created. ready to be wired into `BusShell.tsx`.

---

## Acceptance Criteria

- [ ] When house type is "School Bus", a translucent bus shell is visible around the grid
- [ ] Shell has side walls, rear wall, front wall/nose, and driver bulkhead
- [ ] Window outlines are visible along both side walls
- [ ] Wheel arches are visible at the correct positions (X=6-9, X=28-31)
- [ ] Door opening is outlined on the entry side near the front
- [ ] Roof is absent (open top, cutaway view)
- [ ] Shell does NOT intercept pointer events — grid tools work normally through the shell
- [ ] Shell does NOT appear for other house types (Shipping Container, Tiny Cabin)
- [ ] No performance regression on mobile (maintain 30+ FPS)
- [ ] Shell color/opacity fits the existing design system aesthetic
