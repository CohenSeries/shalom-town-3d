# GOLD ALONE — Creative & Gameplay Direction
Version: 0.2
Status: Direction locked for the next playable build
Platform target: Digital 3D Pie Duo / Pie OS game cartridge

## Creative identity
Gold Alone is an original, futuristic, cinematic home-defense adventure with the playful spirit of a clever-home-invasion comedy. The player is the inventive defender of a remarkable smart home. Two bungling but capable intruders attempt to get inside and reach a valuable golden energy core. The player explores, prepares, improvises, and turns the home's technology and architecture into a sequence of clever, harmless, spectacular surprises.

This is an original world, cast, story, visual language, dialogue, music, and level design. Use the broad genre appeal of a resourceful defender outsmarting intruders; do not copy Home Alone characters, scenes, dialogue, music, trap choreography, or distinctive set pieces.

## Player fantasy
"I know this home better than anyone. Give me a little time, my inventions, and the house itself—and I can outsmart anyone."

The player should feel like a mastermind, not a button presser. Preparation, observation, timing, experimentation, and improvisation are central.

## Tone and presentation
- Futuristic, playful, mischievous, warm, and cinematic.
- Big-screen visual storytelling with expressive original characters and readable physical comedy.
- Harmless slapstick: foam, holographic misdirection, magnetic attraction, inflatable barriers, soft landing systems, slippery surfaces, robotic helpers, and elaborate chain reactions.
- Avoid gore, realistic injury, cruelty, or lethal traps. Intruders are comically inconvenienced, outsmarted, and safely contained.
- A premium science-fiction home: intelligent architecture, glass interfaces, responsive lighting, hidden passages, a dramatic city view, and a central golden core.

## Core gameplay loop
1. **Scout:** Explore the mansion in third person. Observe entry routes, rooms, objects, security panels, and intruder habits.
2. **Prepare:** Collect parts and energy; select and place gadgets; connect devices into trap sequences.
3. **Observe:** Use cameras, sensors, holographic projections, and environmental clues to anticipate the intruders.
4. **Execute:** Trigger defenses manually or let the chain reaction unfold. Timing and placement affect the result.
5. **Improvise:** Intruders adapt. The player can move objects, reroute power, build a quick countermeasure, or use a secret route.
6. **Resolve:** Protect the Golden Core, earn style points, unlock inventions and rooms, and save progress.

## Signature systems
- **Smart-home sandbox:** Interactive doors, lifts, lights, furniture, vents, security panels, and room-to-room systems.
- **Trap designer:** Place, rotate, connect, preview, and test harmless gadgets. Support multi-stage combinations.
- **Intruder brains:** Two distinct personalities with readable tells, patrol/search behaviors, reactions, memory of recently used tricks, and escalating adaptation.
- **Cinematic director:** Contextual camera framing, brief slow-motion highlights, expressive reaction shots, readable cause-and-effect, and a skip option.
- **Mastermind score:** Reward creativity, efficiency, variety, clean execution, optional objectives, and protecting the home—not simply repeated gadget use.
- **Accessible controls:** Keyboard/controller-ready input architecture plus touch controls for Android. Adjustable camera sensitivity, subtitles, remapping, and reduced-motion options.
- **Save system:** Autosave checkpoints and local save slots; do not claim cross-device sync until a backend exists.

## First playable vertical slice: The Winterlight Heist
A self-contained mission in one premium smart mansion during a snowy city night.
- Intro cinematic and a concise playable tutorial.
- Explore the foyer, lounge, gallery, and central atrium.
- Find parts and inspect three starter gadgets: Foam Burst, Holo-Decoy, and Glitter Slide.
- Place or arm defenses, lure intruders, and chain gadget effects.
- Protect the Winterlight / Golden Core until the mission timer ends.
- Mission results, style grade, unlocked reward, and replay.
The existing 2D prototype is a mechanics test only. The next milestone is a real 3D third-person vertical slice with a navigable mansion, player animation, camera follow, collisions, interactive objects, and AI-driven intruders.

## Pie Duo product integration requirements
- Gold Alone is a standalone digital game cartridge launched from Pie OS.
- Pie Duo has exactly two displays. Never add a third display or a bottom screen.
- Support two-display independent mode and one continuous widescreen mode spanning both displays.
- Respect device rotation/orientation and adapt controls and camera framing.
- Treat hardware integration as a later verified milestone; browser builds are prototypes until tested on the actual target device.
- Cohen Series content may appear as optional, accurate educational discoveries. It must not interrupt the main adventure or invent scripture quotations.

## Quality gates
Before calling a build playable:
- Run a production build and automated checks available in the project.
- Test keyboard and touch input, pause/resume, restart, collisions, enemy navigation, mission win/loss, and save/load.
- Check mobile viewport behavior, performance, accessibility, and console errors.
- Have an independent reviewer inspect gameplay clarity, code quality, and exploit/balance issues.
- Report exactly what was tested and what remains unverified.
