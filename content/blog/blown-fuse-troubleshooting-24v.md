---
title: "Blown Fuse? A Disciplined Way to Trace 24V Trailer and Accessory Circuits"
description: "Why blade fuses blow on heavy vehicles, the fuse colours and ratings that matter, and a step-by-step method to find the actual fault instead of feeding the box another fuse."
date: 2026-07-06
category: Technical Explainers
tags: fuses, 24V, troubleshooting, wiring, multimeter
---

A prime mover can carry hundreds of kilowatts and sixty-odd tonnes — and be stopped dead by a fuse worth less than a coffee. Heavy vehicle 24 V systems protect their lighting, controller and relay circuits with sacrificial blade fuses, and when one blows at midnight, the difference between a ten-minute fix and a lost shift is knowing how to trace the fault properly.

## A Blown Fuse Is a Symptom

Fuses blow for three reasons:

1. **A dead short to earth** — a chafed [suzi cable](/blog/suzi-cable-failure-modes), a wire pinched in a trailer junction box, or debris slicing a chassis harness. Current spikes, the element vaporises.
2. **An overload** — aftermarket accessories spliced into an existing circuit, or a wearing motor or solenoid drawing more than its rating.
3. **A transient spike** — inductive kick from relay coils or solenoids, which can fatigue a fuse over repeated events.

If you replace the fuse without knowing which of the three you had, you are rolling dice with the next one.

## Know Your Colours

Blade fuses are colour-coded by rating. The common hierarchy in transport circuits:

- **Tan/orange — 5 A:** instrumentation, sensitive electronics, clearance relays
- **Red — 10 A:** individual lighting circuits, marker arrays
- **Blue — 15 A:** auxiliary lighting, brake-controller logic
- **Yellow — 20 A:** blower fans, heated mirrors
- **Clear — 25 A:** high-draw lighting groups
- **Green — 30 A:** main auxiliary feeds, heavy solenoids

The two rules that never bend: never bypass a blown fuse with foil or wire, and never up-rate a fuse to stop it blowing. A 25 A fuse in a 10 A circuit means the wiring becomes the fuse — melted insulation, fused harnesses, and electrical fires that can consume a cab in minutes.

## The Tracing Method

1. **Confirm the fuse is actually the fault.** With a test lamp or multimeter, check both test tabs on the back of the installed fuse — live on one side only means blown. Arc spatter inside the window suggests a dead short; a sagged, heat-marked element suggests a slow overload.
2. **Check for the obvious down-circuit.** Look for chafing, crushed loom, water sitting in a junction box, or an accessory someone added last week.
3. **Measure to earth.** Multimeter on resistance, between the load side of the fuse holder and chassis earth:
   - **Near-zero ohms** = dead short down-circuit. Now isolate: unplug the suzi coil, then trailer junction blocks, one at a time, watching the meter. The moment the reading jumps high, you have found the faulty segment.
   - **High resistance** = no dead short; suspect an overload or transient event. Inspect motors, solenoids and relays on the circuit.
4. **Replace with the identical rating** and verify operation. If it blows again immediately, you have a short you have not isolated yet — go back to step 3.

## What to Carry

A cheap insurance kit for any working truck: an assortment of Mini, ATO and Maxi blade fuses across the common ratings, a couple of common relays, a test lamp, and a multimeter if you can use one. Add a spare [suzi cable](/guides/suzi-cable) — the single most common cause of trailer-side short circuits and [phantom earth faults](/blog/phantom-earth-faults).

If the trace points to a part you do not have on board, [call us](tel:+61430825007) — we deliver cables, plugs and electrical spares to drivers across [our coverage area](/areas).
