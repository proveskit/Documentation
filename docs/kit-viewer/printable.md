<!-- Generated from guide.json by tools/kit-viewer/build_printable.mjs. Do not edit by hand. -->

# Printable Build Guide

Paper backup of the [3D build guide](index.md) for clean rooms and offline benches. Both come from the same step data.

<p class="kg-screen"><button type="button" class="md-button md-button--primary" onclick="window.print()">Print</button></p>

| # | Step | Phase | Open facts |
| --- | --- | --- | --- |
| 1 | [Finish and test every board first](#prep) | Prep | [1 TBD](#open-items) |
| 2 | [Attach card brackets to the internal boards](#card-brackets) | Structure | [1 TBD](#open-items) |
| 3 | [Square the brackets in one frame half](#square-brackets) | Structure | [1 TBD](#open-items) |
| 4 | [Install the feet](#feet) | Structure | [8 TBD](#open-items) |
| 5 | [Install the L-brackets](#l-brackets) | Structure | [4 TBD](#open-items) |
| 6 | [Mount the boards in the frame half](#boards) | Structure | [1 TBD](#open-items) |
| 7 | [Add the thermocouple and thermal blanket](#thermal) | Structure, optional |  |
| 8 | [Install and route the wire harnesses](#harness) | Wiring | [2 TBD](#open-items) |
| 9 | [Install the other frame half](#second-half) | Structure | [4 TBD](#open-items) |
| 10 | [Square the frame in the assembly jig](#jig) | Structure | [3 TBD](#open-items) |
| 11 | [Connect the faces and run a functional test](#functional-test) | Wiring | [5 TBD](#open-items) |
| 12 | [Close out with the Z boards](#z-faces) | Close out | [3 TBD](#open-items) |
| 13 | [Close out with the XY boards](#xy-faces) | Close out | [4 TBD](#open-items) |
| 14 | [Tie down the antennas](#tie-down) | Close out | [3 TBD](#open-items) |
| 15 | [Run the final jig and electronics checks](#final-check) | Close out | [1 TBD](#open-items) |

<mark class="kg-tbd">TBD (Michael)</mark> marks a fact that the sources leave out or disagree on. Ask before you guess.

<div class="kg-step" markdown>

## 1. Finish and test every board first { #prep }

<p class="kg-phase">Prep</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 1](print/prep.jpg)

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>Wear gloves when you apply solder paste. It contains lead (ch 3).</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Test the solar board sensors before the cells go on. Reworking a sensor with heat damages the cells (ch 3).</span></p>

1. Finish each bench job in the table. The 3D guide starts when all six are ready.
2. Break the tabs off every board.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Soldering and test tools: Chapter 0 list |
| Multimeter |
| Calipers |
| USB cable, Micro-B (ch 0) or USB-C (V3 ch 1): <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

<div class="kg-table" markdown>

**Bench jobs**

| Part | Ready when | How |
| --- | --- | --- |
| Flight controller | The radio is on, and the board LED lights on USB | [V3 ch 1](../Assembly_Guide_V3/Chapter_1.md) |
| Solar faces | Sensors read, and each cell makes a voltage under light | [V3 ch 2](../Assembly_Guide_V3/Chapter_2.md) |
| Foot switches | The flight controller LED blinks at each click | [V3 ch 3](../Assembly_Guide_V3/Chapter_3.md) |
| Battery board | Both cell pairs read the same, about 7.2 V | [V3 ch 4](../Assembly_Guide_V3/Chapter_4.md) |
| Antenna board | Two 165 mm elements (437.4 MHz), and the burn resistor warms up in a burn of 15 s or less | [V3 ch 5](../Assembly_Guide_V3/Chapter_5.md) |
| Frame and jig | Each half measures about 99.77 mm, and the jig is printed | [Ch 6](../assembly_guide/ch_6_structure.md) |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![A battery board with one edge tab broken off and one still on.](../Assembly_Guide_V3/images/6.1removetabs.png)

**Photo.** A battery board with one edge tab broken off and one still on.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- All six rows are ready.
- No board has a tab left on it.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=prep) · [Full procedure](../assembly_guide/ch_0_parts_tools.md)</p>

</div>

<div class="kg-step" markdown>

## 2. Attach card brackets to the internal boards { #card-brackets }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 2](print/card-brackets.jpg)

<p class="kg-gap"><b>Not in the model:</b> The flight controller and payload brackets. The flight controller is a placeholder shape, and the payload slot shows Electra's mass block.</p>

</div>

<div class="kg-do" markdown>

1. Screw two card brackets to each internal board: the flight controller, the battery board and any payload board.
2. On the battery board, put the brackets on the component side, opposite the cells.
3. Leave the screws snug, not tight. You square the brackets in the next step.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| T8 Torx driver (1U structure page) |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Pan head screw, stainless | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | Bracket to board |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![A flight controller with its two card brackets.](figures/card-brackets.jpg)

**Photo.** A flight controller with its two card brackets.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Each board has two brackets.
- The brackets can still shift a little.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=card-brackets) · [Full procedure](../assembly_guide/ch_8_integration.md#2-card-brackets-battery-board)</p>

</div>

<div class="kg-step" markdown>

## 3. Square the brackets in one frame half { #square-brackets }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 3](print/square-brackets.jpg)

</div>

<div class="kg-do" markdown>

1. Loosen the board-to-bracket screws.
2. Mount the board in one frame half, so the frame pulls the brackets out to their full extent.
3. Tighten the board-to-bracket screws, then take the board back out.
4. Repeat for each board.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| T8 Torx driver (1U structure page) |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Pan head screw, stainless | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | Bracket to frame, temporary |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Every board-to-bracket screw is tight.
- The frame half is empty again.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=square-brackets) · [Full procedure](../assembly_guide/ch_8_integration.md)</p>

</div>

<div class="kg-step" markdown>

## 4. Install the feet { #feet }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 4](print/feet.jpg)

<p class="kg-gap"><b>Not in the model:</b> Confirmed foot screws and lock nuts. The model shows simplified ones, two per foot. Do not size parts from them.</p>

</div>

<div class="kg-do" markdown>

1. Seat the lock nuts in the pockets of each foot, with the nylon side facing into the satellite.
2. Put the feet with switches on diagonally opposite corners.
3. Press down on the top of the foot and press it against the frame while you drive the screws.
4. Fit the feet on both halves now. The second half joins later.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Foot screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| Blue Loctite (flight units) |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Foot screw | <mark class="kg-tbd">TBD (Michael)</mark> | <mark class="kg-tbd">TBD (Michael)</mark> | <mark class="kg-tbd">TBD (Michael)</mark> | Foot to frame |
| Lock nut, nylon insert | <mark class="kg-tbd">TBD (Michael)</mark> | <mark class="kg-tbd">TBD (Michael)</mark> |  | Foot pocket |

</div>

<div class="kg-table" markdown>

**The sources disagree on the foot screws and the switch feet. There are 8 feet (V3 ch 3).**

| Source | Foot screw | Switch feet |
| --- | --- | --- |
| [Ch 8, ch 2](../assembly_guide/ch_8_integration.md#3-integrating-satellite-feet) | M2.5x10 pan head, M2.5 lock nut | All diagonal. Make 2 to 4 (ch 2) |
| [V3 ch 3](../Assembly_Guide_V3/Chapter_3.md) | Hex screw, 1.5 mm hex key, nylon lock nut | 4 of the 8 feet |
| 3D guide, first version | M2 | 2, diagonal |
| Confirmed | <mark class="kg-tbd">TBD (Michael)</mark> | <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![Lock nuts in the foot pockets. Left: with a switch. Right: without.](../assembly_guide/images/8-10.png)

**Photo.** Lock nuts in the foot pockets. Left: with a switch. Right: without.

</div>

<div class="kg-figure" markdown>

![Switch feet on diagonal corners, on an older kit with Foot 0 to 3 ports.](../assembly_guide/images/8-9.png)

**Photo.** Switch feet on diagonal corners, on an older kit with Foot 0 to 3 ports.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Each foot sits flush on the frame.
- Each switch clicks when you press its plunger.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=feet) · [Full procedure](../assembly_guide/ch_8_integration.md#3-integrating-satellite-feet)</p>

</div>

<div class="kg-step" markdown>

## 5. Install the L-brackets { #l-brackets }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 5](print/l-brackets.jpg)

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-warning"><b>warning</b> <span>The solar faces sit on top of these screw heads (ch 8).</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Drive screws straight and level into the press-in (PEM) nuts. If a nut pops out, use a lock nut and do not overtighten it.</span></p>

1. Screw the four L-brackets to the frame half.
2. Leave the screws loose enough to shift. You square the frame in the jig.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Screw, stainless, head type <mark class="kg-tbd">TBD (Michael)</mark> | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | L-bracket to frame |

</div>

<div class="kg-table" markdown>

**The sources disagree on the L-bracket screw head.**

| Source | Head |
| --- | --- |
| [Ch 8, V3 ch 6](../assembly_guide/ch_8_integration.md#a-initial-structure-assembly) | Button head, never pan head |
| [1U structure](../core_documentation/hardware/1U_structure.md) | T8 Torx pan head |
| Confirmed | <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Four L-brackets are on.
- No press-in nut has popped out.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=l-brackets) · [Full procedure](../assembly_guide/ch_8_integration.md#a-initial-structure-assembly)</p>

</div>

<div class="kg-step" markdown>

## 6. Mount the boards in the frame half { #boards }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 6](print/boards.jpg)

<p class="kg-gap"><b>Not in the model:</b> The flight controller and payload brackets.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>Keep the two lowest holes at each corner free. They are for the feet.</span></p>

1. Screw each board's card brackets to the frame half at the height you want.
2. Usual layout: flight controller at the top, battery board at the bottom, payload in the middle or on standoffs below the flight controller.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| T8 Torx driver (1U structure page) |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Pan head screw, stainless | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | Card bracket to frame |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Each board is level.
- The side cutouts of the battery board are clear for wires.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=boards) · [Full procedure](../assembly_guide/ch_8_integration.md#2-card-brackets-battery-board)</p>

</div>

<div class="kg-step" markdown>

## 7. Add the thermocouple and thermal blanket { #thermal }

<p class="kg-phase">Structure · Optional</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 7](print/thermal.jpg)

<p class="kg-gap"><b>Not in the model:</b> The thermocouple and the thermal blanket.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>The metal tip of the thermocouple must touch the cell casing.</span></p>

1. Glue the thermocouple to the side of one of the two middle cells.
2. Lay strips of double-sided Kapton tape along the cells, then press the blanket onto the tape.
3. Fold the ends of the blanket back against its outer side.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Space-rated glue |
| Double-sided Kapton tape |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![Thermocouple on a middle cell.](../assembly_guide/images/8-6.jpg)

**Photo.** Thermocouple on a middle cell.

</div>

<div class="kg-figure" markdown>

![Blanket over the cells, ends folded back.](../assembly_guide/images/8-8.png)

**Photo.** Blanket over the cells, ends folded back.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- The glue has cured.
- The thermocouple wire is free to reach the Z− face.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=thermal) · [Full procedure](../assembly_guide/ch_8_integration.md#b-applying-thermocouple)</p>

</div>

<div class="kg-step" markdown>

## 8. Install and route the wire harnesses { #harness }

<p class="kg-phase">Wiring</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 8](print/harness.jpg)

<p class="kg-gap"><b>Not in the model:</b> The wire harnesses.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>Wires outside the side cutouts stop the solar faces from sitting flush.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>915 MHz radio: remove one wire from the 12-position cable before you plug it in. See the full procedure.</span></p>

1. Plug each harness into its port on the internal boards. Match the silkscreen.
2. Route the wires through the cutouts at the sides of the battery board.
3. Leave the far ends loose. They connect after the frame is squared.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Needle nose tweezers |

</div>

<div class="kg-table" markdown>

**Harnesses (Pico-Lock)**

| Port | Pins | Far end |
| --- | --- | --- |
| Face 0 to 3 | 5 | Solar faces on the X and Y sides |
| Face 4 | 5 | Z− solar face |
| Main Board | 12 | Antenna board (top cap) |
| Foot 0 to 3 | 2 | Foot switches |
| RBF Pin | 2 | Remove-before-flight switch, top cap |
| Burn Wire | 2 | Antenna board |
| Battery Heater | 2 | Battery heater |
| Direct Charge | 2 | <mark class="kg-tbd">TBD (Michael)</mark> |
| Wire routes and tie points |  | <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![Which harness goes where. Not to scale. Lines are not wire routes.](figures/harness.svg)

**Schematic.** Which harness goes where. Not to scale. Lines are not wire routes.

</div>

<div class="kg-figure" markdown>

![Port labels on a V2a battery board. In the V3 guide the faces and feet plug into the flight controller board instead.](../assembly_guide/images/8-13.png)

**Photo.** Port labels on a V2a battery board. In the V3 guide the faces and feet plug into the flight controller board instead.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Each connector is latched.
- All wires sit inside the frame outline.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=harness) · [Full procedure](../assembly_guide/ch_8_integration.md#5-cable-management)</p>

</div>

<div class="kg-step" markdown>

## 9. Install the other frame half { #second-half }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 9](print/second-half.jpg)

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>Keep every wire clear of the seam as the halves close.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Drive screws straight and level into the press-in (PEM) nuts.</span></p>

1. Bring in the second half, with its feet already fitted.
2. Screw it to the L-brackets and to the remaining card bracket holes.
3. Leave the screws loose enough that the frame can still shift.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| T8 Torx driver (1U structure page) |
| L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Screw, stainless, head type <mark class="kg-tbd">TBD (Michael)</mark> | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | L-bracket to frame |
| Pan head screw, stainless | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | Card bracket to frame |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- No wire is pinched.
- The frame still shifts by hand.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=second-half) · [Full procedure](../assembly_guide/ch_8_integration.md#a-initial-bracket-mounting)</p>

</div>

<div class="kg-step" markdown>

## 10. Square the frame in the assembly jig { #jig }

<p class="kg-phase">Structure</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 10](print/jig.jpg)

<p class="kg-gap"><b>Not in the model:</b> The assembly jig.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-warning"><b>warning</b> <span>Tighten each screw to the torque in the fastener table of the step that fitted it, no more.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>If the frame does not fit the jig, loosen the frame screws and try again. Leave the foot screws alone.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Take care with the L-bracket screws. Remove only one screw at a time.</span></p>

1. Slide the frame back and forth through the 3D printed jig several times to square it.
2. Keep the frame in the jig and tighten every screw.
3. Flight unit: take out one screw at a time, dip it in blue Loctite and put it back.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Assembly jig, STL link: <mark class="kg-tbd">TBD (Michael)</mark> |
| Calipers |
| T8 Torx driver (1U structure page) |
| L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| Blue Loctite (flight units) |

</div>

<div class="kg-table" markdown>

**The sources disagree on the size to square to.**

| Source | Size |
| --- | --- |
| 3D guide, first version | Rails measure 100 mm x 100 mm |
| [Ch 6](../assembly_guide/ch_6_structure.md) | Each half about 99.77 mm nominal, varies with bends and anodizing |
| Confirmed | <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![A frame standing in the 3D printed jig.](../assembly_guide/images/8-12.png)

**Photo.** A frame standing in the 3D printed jig.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- The frame slides through the jig without force.
- Every frame screw is tight.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=jig) · [Full procedure](../assembly_guide/ch_8_integration.md#4-squaring-the-satellite)</p>

</div>

<div class="kg-step" markdown>

## 11. Connect the faces and run a functional test { #functional-test }

<p class="kg-phase">Wiring</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 11](print/functional-test.jpg)

<p class="kg-gap"><b>Not in the model:</b> The wire harnesses.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-warning"><b>warning</b> <span>Fit both antennas before you power on. The radio must never transmit without them.</span></p>

<p class="kg-callout kg-warning"><b>warning</b> <span>Which test signs off this step: <mark class="kg-tbd">TBD (Michael)</mark>. Ch 9 runs the CircuitPython import flatsattest over Micro USB. The full-kit quick start reads the GDS Channels tab.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Put the RBF jumper in and disconnect the batteries before you unplug a solar face.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>No serial port? Probe the 3.3 V pin and check that no foot switch is pressed (ch 9).</span></p>

1. Find each face's direction with the axis diagram on the antenna board.
2. Plug in the four XY solar faces, the Z− face and the antenna board. Do not screw them down.
3. Stand the kit so that no foot switch is pressed.
4. Full-kit quick start: connect USB-C to FC USB on the antenna board, pull the RBF jumper, and start the ground software (GDS).

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| USB-C data cable |
| Computer with the GDS |
| Multimeter |

</div>

<div class="kg-table" markdown>

**Face ports**

| Port | Face |
| --- | --- |
| Face 0 | <mark class="kg-tbd">TBD (Michael)</mark> |
| Face 1 | <mark class="kg-tbd">TBD (Michael)</mark> |
| Face 2 | <mark class="kg-tbd">TBD (Michael)</mark> |
| Face 3 | <mark class="kg-tbd">TBD (Michael)</mark> |
| Face 4 | Z− |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![The axis diagram, right of center on an older top cap.](../assembly_guide/images/8-15.png)

**Photo.** The axis diagram, right of center on an older top cap.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- A serial port appears on the computer.
- Quick start: the GDS Channels tab shows battery voltage, face temperatures and light levels.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=functional-test) · [Full procedure](../quick_start/paths/full-kit.md#1-power-on-and-listen)</p>

</div>

<div class="kg-step" markdown>

## 12. Close out with the Z boards { #z-faces }

<p class="kg-phase">Close out</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 12](print/z-faces.jpg)

</div>

<div class="kg-do" markdown>

1. If you fitted a thermocouple, screw its wires into the terminal on the Z− face.
2. Screw on the Z− solar face at the bottom.
3. Screw on the antenna board at the top. The two Z boards hold the frame square while you fit the sides.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| T8 Torx driver (1U structure page) |
| Screwdriver for the thermocouple terminal |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Pan head screw, stainless | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | Z− face to frame |
| Antenna board screw | <mark class="kg-tbd">TBD (Michael)</mark> | 4 (full-kit quick start) | <mark class="kg-tbd">TBD (Michael)</mark> | Antenna board to frame |

</div>

<div class="kg-table" markdown>

**Thermocouple terminal, Z− face**

| Wire | Pad |
| --- | --- |
| Yellow | Square |
| Red | Round |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![Inner side of the Z− face: Face 4 connector and thermocouple terminal.](../assembly_guide/images/8-18.png)

**Photo.** Inner side of the Z− face: Face 4 connector and thermocouple terminal.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- Both Z boards sit flush.
- The Face 4 connector is latched.
- All four side harnesses hang free outside the frame.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=z-faces) · [Full procedure](../assembly_guide/ch_8_integration.md#6-integrating-solar-faces-top-cap)</p>

</div>

<div class="kg-step" markdown>

## 13. Close out with the XY boards { #xy-faces }

<p class="kg-phase">Close out</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 13](print/xy-faces.jpg)

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>V3 ch 6 says the antenna board USB-C does not work, so you take a face off to program the kit. The full-kit quick start uses FC USB on the antenna board for data. Which holds for your kit: <mark class="kg-tbd">TBD (Michael)</mark>.</span></p>

<p class="kg-callout kg-caution"><b>caution</b> <span>Wires outside the side cutouts stop a face sitting flush (ch 8).</span></p>

1. Tuck each harness into the side cutouts.
2. Screw the four XY solar faces onto the sides.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Face screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

<div class="kg-table" markdown>

| Fastener | Size | Qty | Torque | Where |
| --- | --- | --- | --- | --- |
| Face screw, stainless, head type <mark class="kg-tbd">TBD (Michael)</mark> | M2.5x5 | <mark class="kg-tbd">TBD (Michael)</mark> | 0.59 N·m (5.22 in-lb) max | XY face to frame |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- All four faces sit flat.
- No wire shows at an edge.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=xy-faces) · [Full procedure](../assembly_guide/ch_8_integration.md#a-solar-faces)</p>

</div>

<div class="kg-step" markdown>

## 14. Tie down the antennas { #tie-down }

<p class="kg-phase">Close out</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 14](print/tie-down.jpg)

<p class="kg-gap"><b>Not in the model:</b> The tie-down line and the burn resistor loop.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-caution"><b>caution</b> <span>The antennas are spring steel (3D viewer parts notes). Hold them until both knots are tied.</span></p>

1. Fold both antennas around the kit.
2. Tie the line to the end of one antenna.
3. Lead the line across the burn resistor by the path in the table.
4. Tie off the other end.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Line, type, length and rating: <mark class="kg-tbd">TBD (Michael)</mark> |
| Scissors |

</div>

<div class="kg-table" markdown>

**The sources disagree on the line and its path.**

| Source | Line | Path |
| --- | --- | --- |
| [Ch 8](../assembly_guide/ch_8_integration.md#7-final-steps) | Fishing line, a long length | Wrap around the satellite, weaving across the burn wire |
| [V3 ch 5](../Assembly_Guide_V3/Chapter_5.md#testing-the-burnwire-circuit) | Fishing line | Tied to the burn resistor |
| 3D viewer parts notes | Berkley FireLine | One loop around the burn resistor, then to the end of the other antenna |
| Confirmed | <mark class="kg-tbd">TBD (Michael)</mark> | <mark class="kg-tbd">TBD (Michael)</mark> |

</div>

</div>

<div class="kg-figures" markdown>

<div class="kg-figure" markdown>

![The 3D viewer parts notes path: one loop around the burn resistor. Not to scale.](figures/tie-down.svg)

**Schematic.** The 3D viewer parts notes path: one loop around the burn resistor. Not to scale.

</div>

<div class="kg-figure" markdown>

![The chapter 8 path, on an older kit with a nichrome burn wire.](../assembly_guide/images/8-19.jpg)

**Photo.** The chapter 8 path, on an older kit with a nichrome burn wire.

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- The line touches the burn resistor.
- Both antennas stay folded when you let go.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=tie-down) · [Full procedure](../assembly_guide/ch_8_integration.md#7-final-steps)</p>

</div>

<div class="kg-step" markdown>

## 15. Run the final jig and electronics checks { #final-check }

<p class="kg-phase">Close out</p>

<div class="kg-pair" markdown>

<div class="kg-view" markdown>

![3D view of step 15](print/final-check.jpg)

<p class="kg-gap"><b>Not in the model:</b> The assembly jig.</p>

</div>

<div class="kg-do" markdown>

<p class="kg-callout kg-warning"><b>warning</b> <span>Do not run a burn test now. It melts the tie-down line.</span></p>

1. Slide the finished kit through the jig once more.
2. Repeat the functional test with everything screwed down.
3. Put the RBF jumper back in. The kit is assembled.

</div>

</div>

<div class="kg-tables" markdown>

<div class="kg-table" markdown>

| Tools |
| --- |
| Assembly jig, STL link: <mark class="kg-tbd">TBD (Michael)</mark> |
| USB-C data cable |
| Computer with the GDS |

</div>

<div class="kg-table" markdown>

**Next, for a flight unit**

| Test | What it shows |
| --- | --- |
| Random vibration | Survives launch. Ask your flight provider for levels |
| Long range radio | Heard from more than 50 km away |
| Thermal vacuum | Works in vacuum and at temperature extremes |

</div>

</div>

<div class="kg-check" markdown>

**Check before moving on**

- The kit slides through the jig without force.
- The functional test passes again.

<p class="kg-sign">Initials ________ &nbsp; Date ____________</p>

</div>

<p class="kg-screen" markdown>[Open this step in 3D](viewer.html?step=final-check) · [Full procedure](../assembly_guide/ch_9_final_tests.md)</p>

</div>

## Open items { #open-items }

Every <mark class="kg-tbd">TBD (Michael)</mark> in the guide, by the step it blocks.

| Step | Open item |
| --- | --- |
| [1. Finish and test every board first](#prep) | USB cable, Micro-B (ch 0) or USB-C (V3 ch 1): <mark class="kg-tbd">TBD (Michael)</mark> |
| [2. Attach card brackets to the internal boards](#card-brackets) | Bracket to board, pan head screw: qty |
| [3. Square the brackets in one frame half](#square-brackets) | Bracket to frame, temporary, pan head screw: qty |
| [4. Install the feet](#feet) | Foot screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| [4. Install the feet](#feet) | Foot to frame, foot screw: size |
| [4. Install the feet](#feet) | Foot to frame, foot screw: qty |
| [4. Install the feet](#feet) | Foot to frame, foot screw: torque |
| [4. Install the feet](#feet) | Foot pocket, lock nut: size |
| [4. Install the feet](#feet) | Foot pocket, lock nut: qty |
| [4. Install the feet](#feet) | Confirmed foot screw |
| [4. Install the feet](#feet) | Confirmed switch feet |
| [5. Install the L-brackets](#l-brackets) | L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| [5. Install the L-brackets](#l-brackets) | L-bracket to frame, screw: head type |
| [5. Install the L-brackets](#l-brackets) | L-bracket to frame, screw: qty |
| [5. Install the L-brackets](#l-brackets) | Confirmed head |
| [6. Mount the boards in the frame half](#boards) | Card bracket to frame, pan head screw: qty |
| [8. Install and route the wire harnesses](#harness) | Direct Charge far end |
| [8. Install and route the wire harnesses](#harness) | Wire routes and tie points far end |
| [9. Install the other frame half](#second-half) | L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| [9. Install the other frame half](#second-half) | L-bracket to frame, screw: head type |
| [9. Install the other frame half](#second-half) | L-bracket to frame, screw: qty |
| [9. Install the other frame half](#second-half) | Card bracket to frame, pan head screw: qty |
| [10. Square the frame in the assembly jig](#jig) | Assembly jig, STL link: <mark class="kg-tbd">TBD (Michael)</mark> |
| [10. Square the frame in the assembly jig](#jig) | L-bracket screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| [10. Square the frame in the assembly jig](#jig) | Confirmed size |
| [11. Connect the faces and run a functional test](#functional-test) | Which test signs off this step: <mark class="kg-tbd">TBD (Michael)</mark>. Ch 9 runs the CircuitPython import flatsattest over Micro USB. The full-kit quick start reads the GDS Channels tab. |
| [11. Connect the faces and run a functional test](#functional-test) | Face 0 face |
| [11. Connect the faces and run a functional test](#functional-test) | Face 1 face |
| [11. Connect the faces and run a functional test](#functional-test) | Face 2 face |
| [11. Connect the faces and run a functional test](#functional-test) | Face 3 face |
| [12. Close out with the Z boards](#z-faces) | Z− face to frame, pan head screw: qty |
| [12. Close out with the Z boards](#z-faces) | Antenna board to frame, antenna board screw: size |
| [12. Close out with the Z boards](#z-faces) | Antenna board to frame, antenna board screw: torque |
| [13. Close out with the XY boards](#xy-faces) | Face screw driver: <mark class="kg-tbd">TBD (Michael)</mark> |
| [13. Close out with the XY boards](#xy-faces) | V3 ch 6 says the antenna board USB-C does not work, so you take a face off to program the kit. The full-kit quick start uses FC USB on the antenna board for data. Which holds for your kit: <mark class="kg-tbd">TBD (Michael)</mark>. |
| [13. Close out with the XY boards](#xy-faces) | XY face to frame, face screw: head type |
| [13. Close out with the XY boards](#xy-faces) | XY face to frame, face screw: qty |
| [14. Tie down the antennas](#tie-down) | Line, type, length and rating: <mark class="kg-tbd">TBD (Michael)</mark> |
| [14. Tie down the antennas](#tie-down) | Confirmed line |
| [14. Tie down the antennas](#tie-down) | Confirmed path |
| [15. Run the final jig and electronics checks](#final-check) | Assembly jig, STL link: <mark class="kg-tbd">TBD (Michael)</mark> |
