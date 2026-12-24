# Interactive 3D Kit

Explore a PROVES 1U CubeSat in your browser. Drag to orbit, scroll or pinch to zoom, and use the **Explode** slider to pull the kit apart. Click any part, or pick it from the parts list, to learn what it does.

Press **Build** for the build guide. Each step shows the parts that go on next, with the tools, the fasteners, the warnings and a check to do before you move on. Use **Next** and **Back**, or the arrow keys, to move between steps.

<iframe src="viewer.html" title="PROVES Kit 3D viewer" style="width: 100%; height: 70vh; border: 0; border-radius: 8px;" loading="lazy" allow="fullscreen"></iframe>

[Start the build guide](viewer.html?step=prep){ .md-button .md-button--primary }
[Open the viewer full screen](viewer.html){ .md-button }
[Print the build guide](printable.md){ .md-button }

| In the guide | It means |
| --- | --- |
| <mark class="kg-tbd">TBD (Michael)</mark> | The sources leave this fact out or disagree on it. Ask before you guess |
| Dashed label on the model | A part the 3D model lacks. The label sits on a nearby part, not on the exact spot |
| Schematic | A drawing that is not to scale |

!!! note "About the model"
    The model is the *PROVES - Electra* flight assembly, exported from Onshape and simplified for the web. The flight controller is a placeholder shape, and fine detail such as PCB traces is reduced. To link straight to a part, add `?part=<id>` to the full-screen URL, for example `viewer.html?part=battery-board`. To open the build guide at a step, add `?step=<number>` or `?step=<id>`, for example `viewer.html?step=5` or `viewer.html?step=feet`.

??? note "Editing the build guide"
    `docs/kit-viewer/guide.json` holds every step. After you change it, run these commands in `tools/kit-viewer/`:

    1. `npm run build-printable` rewrites the printable page.
    2. `node render_steps.mjs` redraws the step pictures. You need it only if you changed what a step shows. The file header gives the arguments.
    3. `npm run check` fails if the printable page or a picture no longer matches the guide.
