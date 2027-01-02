# What was decided

The first list comes from the owner and only changes with their word. The second was worked out along the way and can be changed.

## Settled by the owner

**Look**

- The colours of the first preview are approved.
- Plates come in two groups, colour and metallic, all on one page under their headers. The metals: gold, silver, iron, copper, a green and a blue one.
- The plates that move (`later/thematic-plates`) were finished, then left out of 1.0. They may come later.
- Body weight is a number and a trend. Drawing it as a barbell was an option for a while and went away with 1.0. The widget comes in several sizes, two
  columns wide among them.

**Wording**

- The name is GymTracker, everywhere: in the app, in this repository and in its old commits. English texts, Polish names allowed everywhere.
- The area on top of Train is called "Active workouts". The question when you leave an editor: "Do you want to discard changes?", Yes or No.

**Behaviour**

- Strictly offline. No barcode lookup on the internet, no internet permission in the Android app.
- An update never loses data. There is a full backup in Settings that can be restored.
- Fast with ten years of regular use.
- Editing saves only with Done or Save. Any other way out asks first.
- Every value can be typed. Ready-made items can be hidden. Everything can be shared as JSON.
- Every food can have a barcode, and known brand products bring theirs along.
- Shopping list: animations, and a grace period after a tap.
- Meals: several ways to split the day, with a section for snacks that can be switched off.
- Meal plan: a calendar with a sliding window for several days, one tap for one day. Meals can be moved, edited and deleted.
- Weekly plan without an end, every week or every two weeks, separate from the programs, with optional workouts. "This week" follows the active plan.
- Supersets, muscle map and plate calculator are always on. One-rep max is chosen for each exercise, on for bench press, squat and deadlift.
- New people first choose their features, "Use defaults" skips it. In Settings the same page is called "Choose features again", because "Setup" is
  what you set for an exercise. With programs off, the Plan tab shows only the weekly plan.
- Workouts can be sorted by hand after a tap on Edit. The ones of the active plan stand on top.
- Similar exercises, setups, food prices, supplements and the monthly recap can be switched off. They are on at first.
- Export and import has a button that copies a prompt for a chatbot, which explains the exact format of the file.
- The guide and "Restore default settings" are the last two things in Settings.
- The estimate of burned calories under Weight stays, for information.
- Supplements have a page of their own under Food, "Stack", with a daily checklist. As soon as something isn't daily, it shows the week. The reminder
  comes at 20:00 unless somebody chooses another time, and its setting is in Settings.
- Sets per muscle for a planned week, a record in reach before the set, and sharing by QR code.
- "Setup" is what you set before an exercise, one word for machines, racks and benches. It starts empty. New entries come with suggested names,
  without the ones already there.
- Everybody has at least one gym, which can be named. With one, nobody has to deal with it. With more, every start of a workout asks where it is.
  Each gym has its own setups, and on machines its own records.
- Gyms can be put into groups, such as the branches of one chain. A group shares its records. A new gym is on its own at first.
- All products collected for the import files on 30 December 2026 belong into the app. Each shop and each restaurant can be switched off, and a
  file of foods can be hidden or deleted as a whole.
- Protein share: the part of the calories that is protein, for foods, recipes, meals, days and plans. A switch turns it off, it is on at first.
- Amounts can be entered as grams of protein or as calories. The search forgives typing mistakes. A food can be swapped for a similar one with the
  same calories or protein. The library has stretches.
- Daily targets are for calories and macros, only for protein, or off. When they change or go off, past days keep the ones they had, and the numbers
  come back when somebody switches them on again.
- 1.0 of 31 December 2026 is the first full version, without "pre-release". What was built as 1.2 went out with it.
- The web version and the Android app stay side by side.
- Nutrition tables can be scanned, with the camera or from a photo, without the internet. Nothing is saved before somebody taps Save.
- A recipe can be logged or planned as a batch with other amounts: change, leave out or add ingredients. The recipe stays as it is, the batch is offered
  again the next time, and it can be saved into the recipe or as a new one.
- The brand field shows the brand that was typed in full as well, so that it is clear that it exists.

**Turned down**

- An adaptive calorie target, progress photos.
- For now: strength goals, interval timer, fridge and freezer, what still fits, body measurements, steps and sleep, plates to earn. Offered on
  28 December 2026 and not chosen: a shorter workout when time is short, and a lighter week on request. On 30 December 2026: a widget to log
  what you often eat, your best at each number of reps, and calories for days on the bike at work.

## Worked out along the way

- It looks like a printed training log: black on white (white on black in the dark), ruled lists, wide headings in Archivo, colour only from the plates. Protein is red, carbs blue, fat yellow, fibre green, alcohol black. A full plate is 100 kcal.
- Plain words and sentence case, no middle dots. Buttons at least 44 px, text at least 13 px. A comma works as a decimal sign, search works without Polish accents.
- No red for going over a target. Targets never fall below 1,200 kcal or the resting needs. Unknown nutrients count as "at least", never as zero.
- Bronze is the seventh metal. The green and the blue one are called "Jade steel" and "Blue steel". New workouts take turns through eight colours and never get a metal.
- The order you sort by hand is kept. Only the handles go away again.
- The numbers people see started again twice: the betas went up to 1.2.1, the pre-releases to 1.2, then came 1.0. Android's version codes went on: 10201,
  20200, 30000. The guide has the news of the betas and pre-releases folded away.
- A target for protein alone goes without carbs and fat, because those are worked out from the calories. The running week or month is measured against
  what holds today, an earlier one against what held then. Without a target there is no bar, in the app and in the widget.
- The Android app has had its full name, `io.github.normaldoctor.gymtracker`, since 1.0.1 (27 December 2026). For Android it is another app than the one before, so people bring their log over with a backup once.
- The Android shell has no third-party code. It keeps a second copy of the log, because Android may clear the storage of a web page.
- What to tick off is on the Stack page and on Today, no longer at the bottom of the day under Food. Pausing a supplement keeps its record. Whatever
  is wrong for the evening, such as caffeine, stays out of the reminder until somebody switches it on.
- The most reps with one weight is announced and confirmed, but it is no record: no trophy, not in the summary. Otherwise nearly every workout had one.
- Machines, cables and the Smith machine count by gym. Bars, dumbbells, body weight and cardio count everywhere. The question at the start names the
  gyms, not the groups. A group is only a label on a gym ("Same machines as"): records are worked out from the workouts, so joining and leaving moves
  nothing. A single exercise can be taken out of it ("Different machine here"). A gym with workouts is never deleted, only no longer offered.
- A QR code holds the address of the web version and, behind the `#`, everything that is shared. So the app reads it offline, and any other phone can
  open it. Photos and logs stay out. It ends at version 25 (117 fields), because more is hard to read from a phone.
- The share of protein counts 4 kcal for a gram, divided by the calories on the label, because anybody can check that. The coloured bars use the same
  number for protein and fit the other parts to the rest.
- Copies of foods that people had added from files are put together with the ready-made ones, after a safety copy. Only untouched ones: same name,
  brand, values and portions, no photo and no note of their own. A changed copy stays and hides its ready-made twin.
- A shop that is switched off leaves lists and search, but a barcode still finds its products, and what was eaten before stays.
- When a search finds nothing, words with one wrong letter count, from seven letters on with two. The most common word wins.
- A scanned value is marked "check" unless a second witness confirms it: the other reader, the column for a portion, or another look, and only when the
  energy fits. Fat, carbs and protein are certain together or not at all, because carbs and protein hold the same energy and can hide each other's mistakes.
  A look whose own numbers don't fit never vouches for another one. Measured with 65 photos of real packs, each also played as six scans with a shaky hand,
  dim light and noise: none of them may end with a wrong value that looks certain. In salt a lost comma would go unnoticed, so more than 6 g is always marked.
- What goes into a batch is for the whole pot, not for a portion, because that is what somebody weighs when cooking. The number of portions can change too.
- A reminder is for its day and goes by itself at four in the morning. Otherwise "Taken" on an old one ticks off yesterday.
- Stretches are "Stretch" as equipment. That keeps them out of records, suggestions and sets per muscle without a new field anywhere.
- Only the newest APK is in `download/`, and every release is one commit on `main`.
- For US foods the energy is worked out from the parts. Values below the detection limit count half. Tomato passata uses the average of 19 labels.
