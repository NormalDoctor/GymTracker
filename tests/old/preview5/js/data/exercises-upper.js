// Ready-made upper-body exercises.
// Each block: id | name | Polish name | equipment | type | main muscles | helping muscles | drawing to reuse (optional)
// Then one line per step. A line starting with "!" is the cue to remember.
export const UPPER = `
bench-press|Barbell bench press|Wyciskanie sztangi leżąc|bar|wr|chest|triceps,front-delts
Lie with your eyes under the bar, shoulder blades pulled together and feet flat on the floor.
Lower the bar to your lower chest with your elbows at about 45 degrees.
Press up and slightly back until your arms are straight.
!Keep your wrists stacked over your elbows the whole way.

incline-bench-press|Incline barbell bench press|Wyciskanie sztangi na ławce skośnej|bar|wr|chest,front-delts|triceps
Set the bench to 30 degrees and lie back with your shoulder blades pulled together.
Lower the bar to your upper chest, just below the collarbones.
Press straight up until your arms are locked.
!A steeper bench turns this into a shoulder press, so stay near 30 degrees.

decline-bench-press|Decline barbell bench press|Wyciskanie sztangi głową w dół|bar|wr|chest|triceps,front-delts
Hook your legs under the pads and lie back with your eyes under the bar.
Lower the bar to the bottom of your chest.
Press up until your arms are straight.
!Use a spotter or safety pins, because you can't roll the bar off on a decline.

close-grip-bench-press|Close-grip bench press|Wyciskanie sztangi wąskim chwytem|bar|wr|triceps|chest,front-delts
Grip the bar about shoulder width, no narrower.
Lower it to your lower chest with your elbows tucked by your sides.
Press up and squeeze your triceps at the top.
!If your wrists ache, move your hands a little wider.

wide-grip-bench-press|Wide-grip bench press|Wyciskanie sztangi szerokim chwytem|bar|wr|chest|front-delts,triceps
Grip the bar a hand wider than your normal bench grip.
Lower it to mid-chest with control.
Press up without letting your shoulders roll forward.
!Go lighter than usual, since a wide grip loads the shoulders more.

db-bench-press|Dumbbell bench press|Wyciskanie hantli leżąc|db|wr|chest|triceps,front-delts
Sit with the dumbbells on your thighs and kick them up as you lie back.
Lower them beside your chest until you feel a stretch.
Press up and slightly inwards, stopping just before they touch.
!Weight is per dumbbell.

incline-db-press|Incline dumbbell press|Wyciskanie hantli na ławce skośnej|db|wr|chest,front-delts|triceps
Set the bench to 30 degrees and bring the dumbbells to your shoulders.
Lower them to the sides of your upper chest.
Press up until your arms are straight and the dumbbells are over your shoulders.
!Keep your lower back close to the bench.

decline-db-press|Decline dumbbell press|Wyciskanie hantli głową w dół|db|wr|chest|triceps,front-delts
Hook your legs in, then lie back with the dumbbells held close to your chest.
Lower them beside your lower chest.
Press up until your arms are straight.
!Ask someone to hand you the dumbbells when they get heavy.

incline-hammer-press|Incline hammer-grip press|Wyciskanie hantli na skosie chwytem młotkowym|db|wr|chest|front-delts,triceps
Lie on a 30-degree bench holding the dumbbells with your palms facing each other.
Lower them close to your ribs.
Press up and keep your palms facing in.
!This grip is often the most comfortable one for sore shoulders.

one-arm-db-bench-press|One-arm dumbbell bench press|Wyciskanie hantla jednorącz leżąc|db|wr|chest|triceps,front-delts,obliques
Lie on a flat bench with one dumbbell, feet wide.
Lower the weight beside your chest without letting your body twist.
Press up, finish the set, then switch arms.
!Brace your stomach as if someone were about to poke it.

smith-bench-press|Smith machine bench press|Wyciskanie leżąc na suwnicy Smitha|smith|wr|chest|triceps,front-delts
Place the bench so the bar comes down to your lower chest.
Turn the bar to unhook it and lower it with control.
Press up until your arms are straight and hook it back in when you finish.
!Set the safety stops just below chest height.

smith-incline-press|Smith machine incline press|Wyciskanie na skosie na suwnicy Smitha|smith|wr|chest,front-delts|triceps
Set the bench to 30 degrees so the bar meets your upper chest.
Lower the bar under control.
Press up until your arms are straight.
!Pull your shoulder blades together before you unhook the bar.

chest-press-machine|Chest press machine|Wyciskanie na maszynie siedząc|mach|wr|chest|triceps,front-delts
Set the seat so the handles line up with the middle of your chest.
Press forward until your arms are straight.
Let the handles come back until you feel your chest stretch.
!Keep your shoulder blades against the pad.

incline-chest-press-machine|Incline chest press machine|Wyciskanie na maszynie skośnej w górę|mach|wr|chest,front-delts|triceps
Set the seat so the handles start at upper-chest height.
Press up and forward until your arms are straight.
Return slowly without letting the weights touch down.
!Lower the seat if your shoulders creep up to your ears.

decline-chest-press-machine|Decline chest press machine|Wyciskanie na maszynie skośnej w dół|mach|wr|chest|triceps,front-delts
Set the seat so the handles start beside your lower chest.
Press down and forward until your arms are straight.
Return slowly to a full stretch.
!Think about bringing your upper arms together, not your hands.

db-fly|Dumbbell fly|Rozpiętki z hantlami leżąc|db|wr|chest|front-delts
Lie on a flat bench with the dumbbells over your chest and palms facing in.
Open your arms in a wide arc with your elbows slightly bent.
Bring the dumbbells back up along the same arc.
!Stop when your hands reach chest height.

incline-db-fly|Incline dumbbell fly|Rozpiętki z hantlami na ławce skośnej|db|wr|chest|front-delts
Lie on a 30-degree bench with the dumbbells over your upper chest.
Open your arms wide with your elbows slightly bent.
Squeeze your chest to bring the dumbbells back together.
!Keep the bend in your elbows the same from start to finish.

decline-db-fly|Decline dumbbell fly|Rozpiętki z hantlami głową w dół|db|wr|chest|front-delts
Hook your legs in and hold the dumbbells over your lower chest.
Open your arms in a wide arc.
Bring them back together without bending your elbows further.
!Pick a weight you can stop at any point of the arc.

pec-deck|Pec deck|Rozpiętki na maszynie (butterfly)|mach|wr|chest|front-delts
Set the seat so your elbows sit level with your shoulders.
Bring the pads or handles together in front of your chest.
Return slowly until you feel a stretch.
!Pause for a second with the pads together.

cable-crossover|Cable crossover|Krzyżowanie linek wyciągu górnego|cable|wr|chest|front-delts
Set both pulleys high, take a handle in each hand and step forward.
Lean slightly and bring your hands down and together in front of your hips.
Open your arms again slowly.
!Move from the shoulder and keep your elbows softly bent.

cable-fly-bench|Lying cable fly|Rozpiętki z linkami leżąc|cable|wr|chest|front-delts
Place a flat bench between two low pulleys and lie down with a handle in each hand.
Start with your arms open at chest height.
Bring the handles together over your chest, then open slowly.
!The cable keeps tension at the top, so squeeze there.

incline-cable-fly|Incline cable fly|Rozpiętki z linkami na ławce skośnej|cable|wr|chest,front-delts|
Place an incline bench between two low pulleys.
Bring the handles up and together over your upper chest.
Open your arms slowly to a full stretch.
!Keep your shoulder blades pinned to the bench.

band-crossover|Band crossover|Krzyżowanie gum oporowych|band|bw|chest|front-delts
Fix the band behind you at shoulder height and hold an end in each hand.
Step forward until the band is tight.
Bring your hands together in front of your chest, then open slowly.
!Step further away to make it harder.

chest-dip|Chest dip|Pompki na poręczach (klatka)|body|bw|chest,triceps|front-delts
Support yourself on the bars with straight arms, then lean your chest forward.
Lower until your upper arms are level with the floor.
Push back up without locking your elbows hard.
!Leaning forward hits the chest. Staying upright hits the triceps.

assisted-dip|Assisted dip|Pompki na poręczach ze wspomaganiem|mach|as|chest,triceps|front-delts|chest-dip
Set how much help you want and kneel on the platform.
Lower until your upper arms are level with the floor.
Push back up to straight arms.
!Log the help you used. A smaller number means you're getting stronger.

push-up|Push-up|Pompki|body|bw|chest|triceps,front-delts,abs
Place your hands slightly wider than your shoulders, body in one straight line.
Lower until your chest nearly touches the floor.
Push up without letting your hips sag.
!Put your hands on a bench if the floor version is too hard.

decline-push-up|Decline push-up|Pompki z nogami na ławce|body|bw|chest,front-delts|triceps,abs
Put your feet on a bench and your hands on the floor.
Lower your chest towards the floor in a straight line.
Push back up.
!The higher your feet, the harder it gets.

diamond-push-up|Diamond push-up|Pompki diamentowe|body|bw|triceps|chest,front-delts
Place your hands under your chest with thumbs and index fingers touching.
Lower with your elbows close to your body.
Push up and squeeze your triceps.
!Widen your hands a little if your wrists complain.

ball-push-up|Push-up with feet on a ball|Pompki z nogami na piłce|ball|bw|chest|triceps,abs,front-delts
Rest your shins on an exercise ball and your hands on the floor.
Lower your chest while keeping the ball still.
Push back up.
!Roll the ball closer to your hips to make it easier.

bosu-push-up|Bosu push-up|Pompki na bosu|ball|bw|chest|triceps,abs,front-delts
Hold the edges of the bosu with its flat side up.
Lower your chest towards it without wobbling.
Push back up.
!Slow the lowering down for more stability work.

db-pullover|Dumbbell pullover|Przenoszenie hantla za głowę|db|wr|chest,lats|triceps
Lie on a bench and hold one dumbbell over your chest with both hands.
Lower it behind your head with nearly straight arms.
Pull it back over your chest along the same arc.
!Stop when your ribs start to lift.

barbell-pullover|Barbell pullover|Przenoszenie sztangi za głowę|bar|wr|chest,lats|triceps
Lie on a bench holding a light bar over your chest with bent elbows.
Lower the bar behind your head.
Pull it back to the start with the same elbow bend.
!Start with the empty bar.

deadlift|Deadlift|Martwy ciąg|bar|wr|glutes,hamstrings,lower-back|quads,traps,lats,forearms
Stand with the bar over the middle of your feet and grip it just outside your legs.
Drop your hips, lift your chest and pull the slack out of the bar.
Push the floor away and stand tall, keeping the bar against your legs.
Lower it by sending your hips back first.
!Your back stays flat from the floor to the top.

sumo-deadlift|Sumo deadlift|Martwy ciąg sumo|bar|wr|glutes,quads,adductors|hamstrings,lower-back,traps,forearms
Stand wide with your toes turned out and grip the bar between your legs.
Bring your hips close to the bar and lift your chest.
Push your knees out and stand up.
!If your hips shoot up first, the weight is too heavy.

trap-bar-deadlift|Trap bar deadlift|Martwy ciąg z trap barem|trap|wr|quads,glutes|hamstrings,lower-back,traps,forearms
Stand in the middle of the trap bar and grip the handles.
Bend your knees, lift your chest and brace.
Stand up by pushing through the floor, then lower with control.
!The high handles are the easier starting point.

db-deadlift|Dumbbell deadlift|Martwy ciąg z hantlami|db|wr|glutes,hamstrings|lower-back,quads,forearms
Stand with the dumbbells in front of your thighs.
Send your hips back and bend your knees until the dumbbells pass your knees.
Stand up tall and squeeze your glutes.
!Keep the dumbbells close enough to brush your legs.

smith-deadlift|Smith machine deadlift|Martwy ciąg na suwnicy Smitha|smith|wr|glutes,hamstrings|lower-back,quads,traps
Set the bar at its lowest stop and stand with your feet right under it.
Grip the bar, lift your chest and brace.
Stand up, then lower the bar the same way.
!Place your feet so the bar slides close to your shins.

barbell-row|Barbell row|Wiosłowanie sztangą w opadzie|bar|wr|lats,upper-back|biceps,rear-delts,lower-back
Bend at the hips until your upper body is close to level with the floor.
Pull the bar to your lower ribs, leading with your elbows.
Lower it until your arms are straight.
!If you have to jerk the bar, take some weight off.

underhand-row|Underhand barbell row|Wiosłowanie sztangą podchwytem|bar|wr|lats|biceps,upper-back,lower-back
Grip the bar with your palms facing forward and hinge at the hips.
Pull the bar to your belly button with your elbows close.
Lower slowly.
!Expect more biceps than in the overhand version.

t-bar-row|T-bar row|Wiosłowanie półsztangą (T-bar)|bar|wr|upper-back,lats|biceps,rear-delts,lower-back
Stand over the bar with a flat back and grip the handle.
Pull the weight to your chest and squeeze your shoulder blades.
Lower until your arms are straight.
!Smaller plates give you more room to pull.

one-arm-db-row|One-arm dumbbell row|Wiosłowanie hantlem jednorącz|db|wr|lats,upper-back|biceps,rear-delts
Put one knee and one hand on a bench, with your back flat.
Pull the dumbbell to your hip.
Lower it until you feel your side stretch, then switch arms.
!Pull with your elbow, not your hand.

chest-supported-row|Chest-supported dumbbell row|Wiosłowanie hantlami leżąc na ławce skośnej|db|wr|upper-back,lats|rear-delts,biceps
Lie face down on a bench set to about 40 degrees, dumbbells hanging.
Pull both dumbbells to your ribs.
Lower them slowly to a full stretch.
!Your chest stays on the bench, so your lower back gets a rest.

seated-cable-row|Seated cable row|Przyciąganie linki wyciągu dolnego siedząc|cable|wr|lats,upper-back|biceps,rear-delts
Sit tall with your feet on the plate and a slight bend in your knees.
Pull the handle to your belly button and squeeze your shoulder blades.
Let your arms straighten without rounding your back.
!Only your arms and shoulder blades should move.

machine-row|Machine row|Wiosłowanie na maszynie siedząc|mach|wr|upper-back,lats|biceps,rear-delts
Set the chest pad so you can just reach the handles.
Pull until your elbows pass your body.
Return slowly to a full stretch.
!Keep your chest on the pad.

pull-up|Pull-up|Podciąganie nachwytem|body|bw|lats|upper-back,biceps,forearms
Hang from the bar with your palms facing away, hands wider than your shoulders.
Pull until your chin is over the bar.
Lower all the way to straight arms.
!Start each rep by pulling your shoulders down.

chin-up|Chin-up|Podciąganie podchwytem|body|bw|lats,biceps|upper-back,forearms
Hang from the bar with your palms facing you, hands shoulder width.
Pull until your chin is over the bar.
Lower slowly to straight arms.
!Usually a bit easier than a pull-up, thanks to the biceps.

wide-grip-pull-up|Wide-grip pull-up|Podciąganie szerokim chwytem|body|bw|lats|upper-back,biceps
Grip the bar well outside your shoulders, palms facing away.
Pull your chest towards the bar.
Lower to straight arms.
!A shorter movement, so don't expect your usual number of reps.

neutral-pull-up|Neutral-grip pull-up|Podciąganie chwytem neutralnym|body|bw|lats|biceps,upper-back,forearms
Hang from parallel handles with your palms facing each other.
Pull until your chin passes your hands.
Lower slowly.
!A good choice if other grips bother your elbows.

assisted-pull-up|Assisted pull-up|Podciąganie ze wspomaganiem|mach|as|lats|upper-back,biceps|pull-up
Set how much help you want and kneel or stand on the platform.
Pull until your chin is over the bar.
Lower to straight arms.
!Log the help you used. A smaller number means you're getting stronger.

lat-pulldown|Lat pulldown|Ściąganie drążka wyciągu górnego|cable|wr|lats|biceps,upper-back,rear-delts
Lock your thighs under the pad and grip the bar wider than your shoulders.
Pull the bar to your upper chest with your elbows pointing down.
Let it rise slowly until your arms are straight.
!Lean back only a little. Swinging means it's too heavy.

underhand-pulldown|Underhand lat pulldown|Ściąganie drążka podchwytem|cable|wr|lats,biceps|upper-back
Grip the bar shoulder width with your palms facing you.
Pull it to your upper chest.
Return slowly to straight arms.
!Keep your elbows in front of your body.

close-grip-pulldown|Close-grip lat pulldown|Ściąganie drążka wąskim chwytem|cable|wr|lats|biceps,upper-back
Attach a V-handle and lock your thighs under the pad.
Pull the handle to your chest.
Return slowly and let your lats stretch at the top.
!Lift your chest to meet the handle.

straight-arm-pulldown|Straight-arm pulldown|Ściąganie drążka prostymi rękami|cable|wr|lats|triceps,abs
Stand facing a high pulley with your arms straight in front of you.
Push the bar down to your thighs without bending your elbows.
Let it rise slowly to shoulder height.
!Think of pressing your hands into your pockets.

inverted-row|Inverted row|Podciąganie australijskie|body|bw|upper-back,lats|biceps,rear-delts,abs
Set a bar at hip height and hang under it with your body straight.
Pull your chest to the bar.
Lower to straight arms.
!Bend your knees to make it easier.

back-extension|Back extension|Wyprosty tułowia na ławce rzymskiej|body|bw|lower-back|glutes,hamstrings
Set the pad just below your hip bones and lock your feet in.
Bend forward at the hips with a flat back.
Rise until your body is in a straight line.
!Stop at straight. Leaning further back adds nothing.

ball-back-extension|Back extension on a ball|Wyprosty tułowia na piłce|ball|bw|lower-back|glutes
Lie with your hips on the ball and your feet against a wall.
Lower your chest over the ball.
Lift until your back is straight.
!Keep your neck in line with your back.

superman|Superman|Superman (unoszenie rąk i nóg leżąc)|body|bw|lower-back|glutes,hamstrings
Lie face down with your arms stretched out in front.
Lift your arms, chest and legs a few centimetres off the floor.
Hold for two seconds, then lower.
!Look at the floor to protect your neck.

good-morning|Good morning|Dzień dobry ze sztangą|bar|wr|hamstrings,lower-back|glutes
Stand with a light bar across your upper back.
Push your hips back with soft knees until your upper body is nearly level.
Drive your hips forward to stand up.
!Start much lighter than your squat.

barbell-shrug|Barbell shrug|Szrugsy ze sztangą|bar|wr|traps|forearms
Stand holding the bar in front of your thighs.
Lift your shoulders straight up towards your ears.
Hold for a second, then lower slowly.
!Up and down only. Rolling your shoulders adds nothing.

db-shrug|Dumbbell shrug|Szrugsy z hantlami|db|wr|traps|forearms
Stand with a dumbbell in each hand by your sides.
Lift your shoulders straight up.
Hold for a second, then lower slowly.
!Weight is per dumbbell.

cable-shrug|Cable shrug|Szrugsy na wyciągu|cable|wr|traps|forearms
Stand close to a low pulley and hold the bar with straight arms.
Lift your shoulders towards your ears.
Lower slowly against the cable.
!Keep your arms long and relaxed.

face-pull|Face pull|Przyciąganie linki do twarzy|cable|wr|rear-delts,upper-back|traps
Set a rope at face height and step back with straight arms.
Pull the rope towards your forehead with your elbows high.
Turn your hands back at the end, then return slowly.
!Light and clean beats heavy here.

overhead-press|Overhead press|Wyciskanie żołnierskie (OHP)|bar|wr|front-delts|triceps,side-delts,traps,abs
Stand with the bar on your front shoulders and your hands just outside them.
Squeeze your glutes and press the bar straight up, moving your head out of its way.
Finish with the bar over the middle of your feet, then lower to your collarbones.
!Lean back less by squeezing your glutes harder.

push-press|Push press|Wyciskopodrzut|bar|wr|front-delts,triceps|quads,glutes,side-delts
Hold the bar on your front shoulders.
Dip your knees a few centimetres, then drive up hard.
Use that push to press the bar overhead.
!The dip is short and straight down.

seated-barbell-press|Seated barbell press|Wyciskanie sztangi siedząc|bar|wr|front-delts|triceps,side-delts
Sit with your back supported and the bar at collarbone height.
Press it overhead until your arms are straight.
Lower to just above your collarbones.
!Set the rack so you don't have to reach back for the bar.

seated-db-press|Seated dumbbell press|Wyciskanie hantli siedząc|db|wr|front-delts|triceps,side-delts
Sit with your back supported and the dumbbells at shoulder height.
Press them up until your arms are straight.
Lower to ear height with control.
!Weight is per dumbbell.

one-arm-db-press|One-arm dumbbell press|Wyciskanie hantla jednorącz stojąc|db|wr|front-delts|triceps,side-delts,obliques
Stand with one dumbbell at your shoulder and your other hand on your hip.
Press it overhead without leaning to the side.
Lower slowly, then switch arms.
!Squeeze your glutes to keep your body still.

arnold-press|Arnold press|Arnoldki|db|wr|front-delts,side-delts|triceps
Sit with the dumbbells in front of your shoulders, palms facing you.
Turn your palms forward as you press up.
Reverse the turn on the way down.
!Make the turn smooth, not a jerk at the bottom.

shoulder-press-machine|Shoulder press machine|Wyciskanie na barki na maszynie|mach|wr|front-delts|triceps,side-delts
Set the seat so the handles start at shoulder height.
Press up until your arms are nearly straight.
Lower until your hands are level with your ears.
!Keep your back against the pad.

lateral-raise|Lateral raise|Wznosy hantli bokiem|db|wr|side-delts|traps
Stand with a dumbbell in each hand and a slight bend in your elbows.
Raise your arms to the sides until they reach shoulder height.
Lower slowly.
!Lead with your elbows and leave the swinging to someone else.

cable-lateral-raise|Cable lateral raise|Wznosy bokiem z linką wyciągu|cable|wr|side-delts|traps
Stand side-on to a low pulley with the handle in your far hand.
Raise your arm out to shoulder height.
Lower slowly across your body, then switch arms.
!The cable works the bottom of the lift, where dumbbells are easy.

machine-lateral-raise|Machine lateral raise|Wznosy bokiem na maszynie|mach|wr|side-delts|traps
Sit with your arms against the pads and your elbows bent.
Raise your elbows to shoulder height.
Lower slowly without resting at the bottom.
!Push with your elbows, not your hands.

front-raise|Front raise|Wznosy hantli przodem|db|wr|front-delts|side-delts
Stand with the dumbbells in front of your thighs.
Raise one or both arms to shoulder height.
Lower slowly.
!Pressing already trains this muscle a lot, so a few sets are enough.

barbell-front-raise|Barbell front raise|Wznosy sztangi przodem|bar|wr|front-delts|side-delts
Hold a light bar in front of your thighs with straight arms.
Raise it to shoulder height.
Lower slowly.
!Stand with your back against a wall if you tend to swing.

cable-front-raise|Cable front raise|Wznosy przodem na wyciągu|cable|wr|front-delts|side-delts
Stand with your back to a low pulley, handle in one hand.
Raise your arm forward to shoulder height.
Lower slowly, then switch arms.
!Keep your elbow slightly bent.

bent-over-cable-raise|Bent-over cable raise|Odwrotne rozpiętki z linką w opadzie|cable|wr|rear-delts|upper-back
Stand side-on to a low pulley and bend forward until your back is flat.
Pull the handle out to the side to shoulder height.
Return slowly, then switch arms.
!Keep your elbow angle the same throughout.

rear-delt-raise|Rear delt raise, head supported|Wznosy hantli w opadzie z oparciem głowy|db|wr|rear-delts|upper-back
Bend forward and rest your forehead on a raised bench.
Raise the dumbbells out to the sides.
Lower slowly.
!Use light weights and lead with your little fingers.

lying-rear-delt-raise|Lying rear delt raise|Odwrotne rozpiętki leżąc na ławce|db|wr|rear-delts|upper-back
Lie face down on a bench with the dumbbells hanging below you.
Raise them out to the sides to shoulder height.
Lower slowly.
!Pause for a second at the top.

reverse-pec-deck|Reverse pec deck|Odwrotne rozpiętki na maszynie|mach|wr|rear-delts|upper-back
Sit facing the pad with the handles at shoulder height.
Open your arms until they are in line with your body.
Return slowly.
!Keep your chest on the pad and your neck relaxed.

upright-row|Barbell upright row|Podciąganie sztangi wzdłuż tułowia|bar|wr|side-delts,traps|biceps
Hold the bar in front of your thighs, hands at least shoulder width.
Pull it up along your body until your elbows reach shoulder height.
Lower slowly.
!Stop lower if you feel pinching in your shoulders.

db-upright-row|Dumbbell upright row|Podciąganie hantli wzdłuż tułowia|db|wr|side-delts,traps|biceps
Stand with the dumbbells in front of your thighs.
Pull them up along your body, elbows leading.
Lower slowly.
!Let your wrists relax as the dumbbells rise.

cable-upright-row|Cable upright row|Podciąganie drążka wyciągu wzdłuż tułowia|cable|wr|side-delts,traps|biceps
Stand close to a low pulley with a bar attached.
Pull the bar up along your body until your elbows reach shoulder height.
Lower slowly.
!A wider grip is kinder to your shoulders.

band-upright-row|Band upright row|Podciąganie gumy wzdłuż tułowia|band|bw|side-delts,traps|biceps
Stand on the middle of the band and hold both ends.
Pull your hands up along your body.
Lower slowly.
!Widen your stance to make the band tighter.

cable-internal-rotation|Cable internal rotation|Rotacja wewnętrzna ramienia na wyciągu|cable|wr|front-delts|chest
Sit or stand side-on to a pulley set at elbow height.
Keep your elbow at your side and turn your forearm across your body.
Return slowly, then switch arms.
!Small and light. This one is for healthy shoulders.

cuban-press|Cuban press|Cuban press (rotacje z hantlami)|db|wr|rear-delts,side-delts|traps
Raise your elbows to shoulder height with the dumbbells hanging down.
Rotate your forearms up until your hands point at the ceiling.
Reverse the movement slowly.
!Use the lightest dumbbells in the gym at first.

band-reverse-fly|Band reverse fly|Odwrotne rozpiętki z gumą|band|bw|rear-delts|upper-back
Fix the band in front of you and hold an end in one or both hands.
Pull your arm out and back at shoulder height.
Return slowly.
!Squeeze your shoulder blades at the end.

barbell-curl|Barbell curl|Uginanie ramion ze sztangą stojąc|bar|wr|biceps|forearms
Stand with the bar at your thighs and your palms facing forward.
Curl it to your shoulders with your elbows still.
Lower slowly to straight arms.
!If your hips help, the bar is too heavy.

ez-bar-curl|EZ-bar curl|Uginanie ramion ze sztangą łamaną|ez|wr|biceps|forearms
Hold the angled part of the bar with your palms tilted inwards.
Curl it to your shoulders.
Lower slowly to straight arms.
!Easier on the wrists than a straight bar.

db-curl|Dumbbell curl|Uginanie ramion z hantlami|db|wr|biceps|forearms
Stand with a dumbbell in each hand.
Curl both up, turning your palms towards your shoulders.
Lower slowly to straight arms.
!Weight is per dumbbell.

alternating-db-curl|Alternating dumbbell curl|Uginanie ramion z hantlami naprzemiennie|db|wr|biceps|forearms
Stand with a dumbbell in each hand.
Curl one arm, lower it, then curl the other.
One rep means both arms are done.
!Keep the resting arm straight.

seated-db-curl|Seated dumbbell curl|Uginanie ramion z hantlami siedząc|db|wr|biceps|forearms
Sit on the end of a bench with your arms hanging.
Curl the dumbbells to your shoulders.
Lower slowly to straight arms.
!Sitting takes your legs out of the lift.

hammer-curl|Hammer curl|Uginanie ramion chwytem młotkowym|db|wr|biceps,forearms|
Stand with the dumbbells by your sides and your palms facing in.
Curl them up without turning your hands.
Lower slowly.
!Trains the outer arm and the forearm as well.

cross-body-hammer-curl|Cross-body hammer curl|Uginanie młotkowe w poprzek ciała|db|wr|biceps,forearms|
Stand with the dumbbells by your sides, palms facing in.
Curl one dumbbell towards the opposite shoulder.
Lower it, then switch arms.
!Keep your elbow close to your side.

concentration-curl|Concentration curl|Uginanie ramienia w podporze o kolano|db|wr|biceps|forearms
Sit and rest your elbow against the inside of your thigh.
Curl the dumbbell to your shoulder.
Lower slowly to a straight arm, then switch.
!Squeeze hard at the top.

incline-db-curl|Incline dumbbell curl|Uginanie ramion z hantlami na ławce skośnej|db|wr|biceps|forearms
Lie back on a bench set to about 60 degrees with your arms hanging.
Curl the dumbbells without moving your upper arms forward.
Lower to a full stretch.
!Expect to use less weight than when standing.

preacher-curl|Barbell preacher curl|Uginanie ramion na modlitewniku|bar|wr|biceps|forearms
Rest your upper arms on the pad and hold the bar with your palms up.
Curl the bar towards your shoulders.
Lower slowly until your arms are almost straight.
!Don't drop into the bottom position.

db-preacher-curl|Dumbbell preacher curl|Uginanie ramienia z hantlem na modlitewniku|db|wr|biceps|forearms
Rest one upper arm on the pad with a dumbbell in your hand.
Curl it towards your shoulder.
Lower slowly, then switch arms.
!Start with your weaker arm.

cable-preacher-curl|Cable preacher curl|Uginanie ramion na modlitewniku z wyciągiem|cable|wr|biceps|forearms
Place a preacher bench in front of a low pulley.
Curl the bar towards your shoulders.
Lower slowly against the cable.
!The tension never drops, so stay strict.

machine-preacher-curl|Machine preacher curl|Modlitewnik na maszynie|mach|wr|biceps|forearms
Set the seat so your upper arms lie flat on the pad.
Curl the handles towards your shoulders.
Lower slowly to a full stretch.
!Line your elbows up with the machine's hinge.

machine-curl|Machine curl|Uginanie ramion na maszynie|mach|wr|biceps|forearms
Sit with your elbows level with the machine's hinge.
Curl the handles up.
Lower slowly to straight arms.
!Keep your shoulders down.

cable-curl|Cable curl|Uginanie ramion na wyciągu dolnym|cable|wr|biceps|forearms
Stand in front of a low pulley with a straight bar attached.
Curl the bar to your shoulders with still elbows.
Lower slowly.
!Take a step back to keep the cable tight at the bottom.

one-arm-cable-curl|One-arm cable curl|Uginanie ramienia na wyciągu jednorącz|cable|wr|biceps|forearms
Stand next to a low pulley with a handle in one hand.
Curl the handle to your shoulder.
Lower slowly, then switch arms.
!Keep your elbow at your side.

rope-hammer-curl|Rope hammer curl|Uginanie młotkowe z liną na wyciągu|cable|wr|biceps,forearms|
Attach a rope to a low pulley and hold it with your palms facing in.
Curl your hands towards your shoulders.
Lower slowly.
!Pull the ends of the rope apart at the top.

overhead-cable-curl|Overhead cable curl|Uginanie ramion na wyciągu górnym (brama)|cable|wr|biceps|forearms
Stand between two high pulleys with your arms out to the sides.
Curl both handles towards your ears.
Straighten your arms slowly.
!Keep your upper arms level with the floor.

drag-curl|Drag curl|Drag curl (uginanie sztangi wzdłuż tułowia)|bar|wr|biceps|forearms,rear-delts
Hold the bar against your thighs with your palms up.
Pull your elbows back as the bar slides up your body.
Lower it along the same path.
!The bar touches you the whole way.

spider-curl|Spider curl|Spider curl (uginanie z oparciem klatki)|bar|wr|biceps|forearms
Lean your chest on the steep side of a preacher bench, arms hanging straight down.
Curl the bar up without moving your upper arms.
Lower slowly.
!The hardest point is at the top, so pause there.

zottman-curl|Zottman curl|Uginanie Zottmana|db|wr|biceps,forearms|
Curl the dumbbells up with your palms facing up.
Turn your palms down at the top.
Lower slowly, then turn your palms back up.
!Pick a weight your forearms can lower.

reverse-db-curl|Reverse dumbbell curl|Uginanie ramion nachwytem z hantlami|db|wr|forearms|biceps
Stand with the dumbbells in front of your thighs, palms facing back.
Curl them up with your palms down.
Lower slowly.
!Keep your wrists straight.

band-curl|Band curl|Uginanie ramion z gumą|band|bw|biceps|forearms
Stand on the band and hold an end in each hand.
Curl your hands to your shoulders, together or one at a time.
Lower slowly.
!Shorten the band to make it harder.

triceps-pushdown|Triceps pushdown|Prostowanie ramion na wyciągu górnym|cable|wr|triceps|
Stand in front of a high pulley with your elbows at your sides.
Push the bar down until your arms are straight.
Let it rise until your forearms are just above level.
!Your elbows stay put. Only your forearms move.

rope-pushdown|Rope pushdown|Prostowanie ramion z liną na wyciągu|cable|wr|triceps|
Attach a rope to a high pulley and hold the ends.
Push down and pull the ends apart at the bottom.
Return slowly.
!Hold the bottom for a second.

v-bar-pushdown|V-bar pushdown|Prostowanie ramion na wyciągu z drążkiem V|cable|wr|triceps|
Attach a V-shaped bar to a high pulley.
Push down until your arms are straight.
Return slowly.
!The angled grip lets most people go a little heavier.

reverse-grip-pushdown|Reverse-grip pushdown|Prostowanie ramion na wyciągu podchwytem|cable|wr|triceps|forearms
Hold the bar with your palms facing up.
Push it down until your arms are straight.
Return slowly.
!Use a lighter weight than for normal pushdowns.

one-arm-pushdown|One-arm pushdown|Prostowanie ramienia na wyciągu jednorącz|cable|wr|triceps|
Hold a single handle on a high pulley.
Push down until your arm is straight.
Return slowly, then switch arms.
!Keep your shoulder still.

skull-crusher|Skull crusher|Wyciskanie francuskie leżąc|bar|wr|triceps|
Lie on a bench with the bar over your chest and your hands shoulder width.
Bend only your elbows to lower the bar to your forehead or just behind it.
Straighten your arms.
!Lowering behind your head is easier on the elbows.

lying-db-extension|Lying dumbbell triceps extension|Wyciskanie francuskie hantlami leżąc|db|wr|triceps|
Lie on a bench with the dumbbells over your chest, palms facing in.
Bend your elbows to lower them beside your ears.
Straighten your arms.
!Keep your elbows pointing at the ceiling.

overhead-barbell-extension|Overhead barbell extension|Wyciskanie francuskie sztangi stojąc|bar|wr|triceps|abs
Hold a light bar overhead with your hands close together.
Bend your elbows to lower it behind your head.
Straighten your arms.
!Squeeze your glutes so your back doesn't arch.

overhead-db-extension|Overhead dumbbell extension|Wyciskanie francuskie hantla oburącz|db|wr|triceps|
Hold one dumbbell overhead with both hands.
Lower it behind your head by bending your elbows.
Straighten your arms.
!Let your elbows open a little if that feels better.

one-arm-overhead-extension|One-arm overhead extension|Wyciskanie francuskie hantla jednorącz|db|wr|triceps|
Hold one dumbbell overhead with a straight arm.
Lower it behind your head.
Straighten your arm, then switch.
!Support your elbow with your free hand.

overhead-cable-extension|Overhead cable extension|Prostowanie ramion nad głową na wyciągu|cable|wr|triceps|
Stand with your back to a low pulley and hold the rope behind your head.
Straighten your arms overhead.
Bend your elbows slowly to a full stretch.
!A strong stretch here is a good thing.

triceps-kickback|Triceps kickback|Prostowanie ramienia w opadzie (kickback)|db|wr|triceps|rear-delts
Put one knee and one hand on a bench, upper arm level with your body.
Straighten your arm behind you.
Bend it slowly, then switch arms.
!Only your forearm moves.

bench-dip|Bench dip|Pompki odwrotne na ławce|body|bw|triceps|chest,front-delts
Put your hands on a bench behind you and stretch out your legs.
Lower until your elbows reach 90 degrees.
Push back up.
!Go only as deep as your shoulders like.

triceps-dip|Triceps dip|Pompki na poręczach (triceps)|body|bw|triceps|chest,front-delts
Support yourself on the bars with your body upright.
Lower with your elbows pointing back.
Push up to straight arms.
!Add weight with a belt once 12 reps are easy.

dip-machine|Dip machine|Pompki na maszynie siedząc|mach|wr|triceps|chest,front-delts
Sit with the handles beside your hips.
Push down until your arms are straight.
Return slowly until your elbows reach 90 degrees.
!Keep your shoulders away from your ears.

jm-press|JM press|JM press|bar|wr|triceps|chest,front-delts
Lie on a bench as for a close-grip bench press.
Lower the bar towards your upper chest while your forearms fold back.
Press up and straighten your arms.
!Learn it with an empty bar first.

tate-press|Tate press|Tate press|db|wr|triceps|chest
Lie on a bench with the dumbbells over your chest, palms facing your feet.
Bend your elbows out to the sides and lower the ends to your chest.
Straighten your arms.
!Move slowly, since the angle is unusual.

triceps-machine|Triceps extension machine|Prostowanie ramion na maszynie|mach|wr|triceps|
Set the seat so your upper arms lie flat on the pad.
Straighten your arms.
Return slowly.
!Line your elbows up with the machine's hinge.

wrist-curl|Wrist curl|Uginanie nadgarstków podchwytem|bar|wr|forearms|
Rest your forearms on a bench or your thighs, palms up.
Let the bar roll towards your fingers.
Curl your wrists up.
!Higher reps, 15 or more, suit this best.

reverse-wrist-curl|Reverse wrist curl|Uginanie nadgarstków nachwytem|bar|wr|forearms|
Rest your forearms on a bench or your thighs, palms down.
Lower the bar by bending your wrists.
Lift the backs of your hands towards you.
!Half the weight of a normal wrist curl is plenty.

dead-hang|Dead hang|Zwis na drążku|body|t|forearms|lats,upper-back
Hold a pull-up bar with straight arms.
Hang with your feet off the floor and breathe calmly.
Step down before your grip gives way.
!Good for grip strength and tired shoulders.
`;
