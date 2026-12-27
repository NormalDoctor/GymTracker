// The guide in Settings. Keep it up to date: whatever changes in the app changes here in the same step.
// The test guide.mjs fails when an optional feature or a setting isn't explained, or when a link leads nowhere.
//
// An article is { id, title, feature, words, body }. "feature" shows its switch right in the article, "words" helps the search.
// A body is a list of blocks: text, or [kind, ...]. Kinds: steps, list, terms ([name, text] pairs), tip, open (button text, screen).
// In a text, **so** is bold, and [[id|words]] links to another article.
import { android, xiaomi } from '../phone.js';

const here = (text, screen) => (android ? [['open', text, screen]] : []);              // Buttons to pages only the Android app has
export const GUIDE = [
  { title: 'Start here', articles: [
    { id: 'what', title: 'What GymTracker is', words: 'offline private internet prywatność', body: [
      'A log for your workouts, your meals and your weight. You plan a workout, tick off your sets, and see what you lifted last time. You log what you eat, and see calories, protein and the rest. Everything is worked out on your phone.',
      'There is no account, no server and no advertising. Nothing you enter leaves the phone, unless you save or send a file yourself.',
      'This is a pre-release of version 1.0: complete and made for every day, before the last polish. Your log always comes along.' ] },
    ...(android ? [] : [{ id: 'install', title: 'Put it on your phone', words: 'home screen icon iphone android safari chrome ekran', body: [
      'You need the internet once, to open the address of the app. Then put it on your home screen:',
      ['terms', ['iPhone', 'Open the page in Safari. Tap the button with three dots, then Share, then “Add to Home Screen”. Leave “Open as Web App” on. On older iPhones the Share button is right at the bottom. Then open GymTracker from the home screen once while you are still online.'], ['Android', 'Open the page in Chrome. Tap the three dots at the top right, then “Add to home screen”, then “Install”.']],
      ['tip', 'On an iPhone the installed app has a log of its own, which starts empty. So install it first, then start logging. If you already logged something in Safari, save a backup there and restore it in the installed app.'],
      'For Android phones there is also an app file that can do a bit more. See [[android|the Android app]].' ] }]),
    { id: 'setup', title: 'The setup', words: 'first start choose features defaults pierwsze uruchomienie konfiguracja', body: [
      'When you open GymTracker for the first time, it asks which of the [[optional|optional features]] you want to use. Switch on what you like and tap **Start**. “Use defaults” skips the question.',
      'You can change all of it later: one switch at a time at the top of Settings, or with “Go through the setup again” at the bottom.', ['open', 'Open the setup', 'setup'] ] },
    { id: 'tabs', title: 'Finding your way', words: 'navigation menu today train food progress', body: [
      ['terms', ['Today', 'Your next workout, your week as a loaded bar, what you ate, your weight, and your last workouts.'], ['Train', 'Your workouts, your plan and your exercises.'], ['Food', 'The day you are logging, the meal plan, recipes and foods.'], ['Progress', 'Training, food statistics and weight.'], ['Settings', 'The gear at the top right of Today.']],
      'Every number in the app can be typed. The plus and minus next to it are only a shortcut. A comma works as a decimal point.',
      'Search understands English and Polish, with or without Polish letters: “lydki” finds “łydki”.' ] },
    { id: 'saving', title: 'Done and Save', words: 'discard changes unsaved edit back arrow zapisz odrzuć zmiany gotowe', body: [
      'When you edit something, such as a workout, a recipe or your plan, only **Done** or **Save** keeps your changes. If you leave in any other way, with the arrow, the phone’s back key, a swipe, a tap next to a dialog or another tab, the app asks “Do you want to discard changes?”. **Yes** throws them away, **No** takes you back to them. If you didn’t change anything, it doesn’t ask.',
      'What you log is saved at once: sets, food, water, supplements and ticks. So are the switches in Settings.',
      ['tip', 'If the phone closes the app while you edit a workout, a program, your weekly plan or a past workout, your unfinished changes are back when you open that page again.'] ] },
    { id: 'ready', title: 'Ready-made and your own', words: 'hide presets examples ukryj gotowe', body: [
      'GymTracker comes with workouts, programs, exercises, recipes and foods to start from. You can change any of them: your version replaces the original, and “Restore the original” in its menu brings that back. Or copy one and change the copy.',
      'To see only what you made, switch the ready-made items off in Settings, one kind at a time. What you changed or marked with a star stays.',
      ['open', 'Open Settings', 'settings'] ] } ] },
  { title: 'Training', articles: [
    { id: 'workouts', title: 'Workouts', words: 'create copy edit plan active sort order trening utwórz kopiuj aktywne sortowanie kolejność', body: [
      'A workout is a list of exercises with sets, reps and rest. Make one under Train with **New**, or open any workout and use its menu to copy, edit, share or delete it.',
      ['list', 'Sets, the lowest and highest number of reps, and the rest are typed or stepped. A planned weight is optional. It is what you start with the first time, and again whenever you change it. In between, your last session counts.', '“Edit each set” lets sets differ from each other, for example 12, 10 and 8 reps, or a heavy set and lighter ones after it.', 'Drag an exercise by its grip to move it. A note on an exercise is shown while you train.', 'Every workout has [[looks|a plate of its own]].'],
      '**Active workouts** at the top of Train are the ones in your [[week|weekly plan]] or in the program you are running, in the order of the days. Your other workouts follow, with the one you did last on top.',
      'To sort by hand, tap **Edit** above the list, drag the workouts by their grips and tap **Done**. The same page has a menu for each workout, and “Sort by itself again” brings the usual order back.' ] },
    { id: 'looks', title: 'Plates', words: 'plate color colour metallic thematic theme gold silver iron copper bronze jade fire demonic angelic water sea thunder storm lightning galaxy blossom kolor talerza metaliczny tematyczny złoty srebrny żelazo miedź ogień woda morze burza', body: [
      'Every workout and every recipe has a plate, so you recognise it in lists, on the bar of your week and in the history. Choose it at the top when you edit the workout or the recipe. All 28 are on one page:',
      ['terms', ['Colour', '14 plain colours, from burgundy to black.'], ['Metallic', 'Gold, silver, iron, copper, bronze, jade steel and blue steel, with a shine.'], ['Thematic', 'Demonic, angelic, blossom, fire, water, thunder and galaxy. These move: the pentagram turns and changes its shape, waves roll in, lightning strikes between the clouds.']],
      'If you want the thematic plates to stand still, switch off “Moving plates” in Settings, under Look and language. They also stand still when your phone is set to show less motion.' ] },
    { id: 'log', title: 'Logging a workout', words: 'sets reps weight previous last time number pad notes seria powtórzenia ciężar', body: [
      ['steps', 'Tap **Start** on Today or on a workout. You can also start empty and add exercises as you go.', 'The column **Last** shows what you did last time. Tap a value there to take it over.', 'The grey numbers are a proposal. Tap the tick and the set is logged with them, or tap a number to type your own.', 'After the tick the rest timer starts and the next set is ready.', 'Tap **Finish** when you are done. Sets you didn’t tick are left out.'],
      'Tap the number of a set to make it a warm-up, a drop set or a set to failure, or to remove it. Warm-ups don’t count for records and statistics. “Add warm-ups” puts two or three lighter sets in front.',
      'You can close the app in the middle of a workout. It waits for you exactly where you left it.',
      ['tip', 'Forgot to log a workout? Open the history and use “Add a past workout”. To correct one, open it and choose “Correct sets”.'] ] },
    { id: 'previous', title: 'Where the previous values come from', words: 'same workout any workout last ostatnio', body: [
      'In Settings, under Logging, you choose between **Same workout** (what you did the last time you ran this plan) and **Any workout** (the last time you did this exercise at all). While you train you can switch for each exercise, if the two differ.' ] },
    { id: 'rest', title: 'The rest timer', words: 'sound vibrate screen awake pause przerwa dźwięk wibracje', body: [
      'It starts after each set, with the rest of that exercise. After a warm-up it is a minute at most. Add or take off 15 seconds, or close it.',
      'In Settings you choose the usual rest for new exercises, whether the timer starts by itself, and whether it makes a sound or vibrates. “Keep the screen on while training” stops the phone from locking.',
      android ? '[[alarm|The rest alarm]] rings even with the phone locked or another app open.' : ['tip', 'Phones put web apps to sleep in the background, so sound and vibration only work while GymTracker is on the screen. iPhones don’t let web apps vibrate at all. [[android|The Android app]] rings with the phone locked, too.'] ] },
    { id: 'exercises', title: 'Exercises', words: 'own create photo ćwiczenia zdjęcie własne', body: [
      'The library has more than 200 exercises, most with a drawing of the movement, instructions and the muscles they work. Your own can be just a name, or a whole page with photos, muscles, steps, notes and a link.',
      ['terms', ['Weight and reps', 'Most exercises.'], ['Bodyweight', 'Pull-ups, dips. You can add weight.'], ['Assisted', 'The number is the help the machine gives, so less is better.'], ['Time', 'Planks and holds, with a stopwatch.'], ['Distance', 'Running and rowing, or carrying a weight.']],
      'On an exercise’s History page you find every session, a chart and your records.' ] },
    { id: 'suggestions', title: 'Weight suggestions', feature: 'suggestions', words: 'progression next weight progresja', body: [
      'Looks at your last session with an exercise and proposes the next one, with the reason next to it. Every set goes by its own weight and its own reps, so a heavy set with lighter ones after it stays that way.',
      ['list', 'You got every planned rep: all sets go up by one step.', 'With a range, such as 8 to 12 reps: one more rep each time, until every set has 12. Then up by one step.', 'A set fell short: same weights again.', 'Light weights, where one step is a lot: a few more reps first.', 'Short twice in a row: drop by about 10% and build up again.', 'More than four weeks without it: ease back in with 10% less.'],
      '“Use last” swaps the proposal for last time’s numbers. The size of a step depends on the equipment, and you can set it for each exercise when you edit it.' ] },
    { id: 'similar', title: 'Similar exercises', feature: 'similar', words: 'machine taken busy alternative swap replace podobne ćwiczenia zajęta maszyna zamiennik', body: [
      'Is the machine taken? While you train, tap the two arrows next to an exercise. You see others for the same muscles, the ones you have done before first, with what you lifted last time. A tap puts the new one in. Sets you have already logged stay with the old exercise, and the new one takes over the rest.',
      'You also find them on the page of every exercise, and with “Swap for another exercise” when you edit a workout. With [[gyms|several gyms]], what isn’t there comes last.' ] },
    { id: 'gyms', title: 'Several gyms', feature: 'gyms', words: 'gym place location home hotel equipment machines siłownia kilka siłowni sprzęt dom', body: [
      'Do you train in more than one place? Add your gyms in Settings, under Units and equipment. Each one has its own barbell, its own plates and its own kinds of equipment.',
      ['list', 'Choose where you are at the top of Train, or during a workout.', 'The [[plates|plate calculator]] uses the plates of that gym.', 'On machines and cables, “Last” and the suggestions come from the same gym, because the same number feels different on another machine. Bars and dumbbells are the same everywhere.', 'An exercise the gym doesn’t have can be marked with “Not in …” in its menu. The app then offers [[similar|similar ones]].'],
      'With a single gym there is nothing to choose, and your bar and plates are simply in Settings.' ] },
    { id: 'week', title: 'Weekly plan', words: 'schedule days training week two weeks A B plan tygodniowy tydzień grafik dni', body: [
      'Under Train, Plan, you put your workouts on the days you train. The plan has no end. It repeats every week, or every two weeks with a week A and a week B.',
      ['steps', 'Tap **Plan your week**, or **Edit** once you have a plan.', 'Tap a day and choose a workout. “Rest day” takes it off again.', 'Tap **Optional** next to a workout that is only a bonus.'],
      'Today shows which workout is next. If you miss one, it waits for you until the end of the week. You can also do a workout on another day than planned, and it still counts.',
      'The loaded bar on Today follows your plan: a plate for every workout you did, and an outline for every one that is still open. Tap an outline to see that workout or to start it.', ['open', 'Edit your weekly plan', 'week-edit'] ] },
    { id: 'optional-workouts', title: 'Optional workouts', words: 'bonus extra opcjonalne dodatkowe treningi', body: [
      'In the weekly plan and in programs you can mark a workout as optional. It is offered on its day, but it isn’t part of your goal for the week, and you can’t miss it. In the plan it has a dashed ring, and on the bar a small outline.' ] },
    { id: 'programs', title: 'Multi-week programs', feature: 'programs', words: 'calendar week deload lighter plan treningowy', body: [
      'A program is a plan with an end: it puts workouts on the days of the week for a number of weeks. Start one, and it takes the place of your [[week|weekly plan]] until it is over. If a weekly plan is all you want, switch programs off, and the Plan tab shows nothing else.',
      'Weeks can alternate, and you can mark lighter weeks. In those, GymTracker plans fewer sets and about 15% less weight. Finish or restart a program from its page.',
      'You can still train anything else in between. Without a program and without a weekly plan, Today proposes the workout you did longest ago.' ] },
    { id: 'supersets', title: 'Supersets and circuits', words: 'join group superserie obwód', body: [
      'While you edit a workout, tap “Join as a superset” between two exercises. Join three or more for a circuit. While you train, GymTracker goes from one to the next and starts the rest after each round.' ] },
    { id: 'plates', title: 'Plate calculator', words: 'barbell bar plates talerze sztanga gryf', body: [
      'When you type the weight of a barbell exercise, the number pad shows which plates go on each side. Tell the app in Settings, under Units and equipment, what your empty barbell weighs and which plates your gym has. Each of [[gyms|several gyms]] has its own. An exercise with another bar can have its own bar weight.' ] },
    { id: 'orm', title: 'One-rep max estimates', words: '1RM epley maximum maks', body: [
      'An estimate of the most you could lift once, worked out from your sets of up to 12 reps (Epley formula). You choose it for each exercise. It is on for the bench press, the deadlift and the squat, and off for all others. The switch is on the exercise’s History page, where you also find a calculator.',
      'It is most reliable up to about 10 reps. Build up to a real maximum slowly, with a spotter or safety bars.' ] },
    { id: 'rpe', title: 'Effort rating (RPE)', feature: 'rpe', words: 'RIR effort wysiłek', body: [
      'Rate how hard a set was, from 6 to 10. 10 means you couldn’t have done one more rep, 8 means two were left. The number pad shows the scale while you enter reps. Suggestions take it into account: if every rep was there but it was close to your limit, the weight stays for one more session.' ] },
    { id: 'history', title: 'History and records', words: 'calendar past edit records PR historia rekordy', body: [
      '“All workouts” on Today opens the calendar. Tap the name of the month to jump to another one, even years back. A tap on a day opens its workout.',
      'A trophy marks a record: heaviest weight, best one-rep max, most reps, longest time or distance. After a workout you see what you beat, and Progress lists the latest ones.' ] },
    { id: 'musclemap', title: 'Muscle map', words: 'muscles sets per week mięśnie serie', body: [
      'Under Progress, Training: how many hard sets each muscle got, as a map of the body and as a list. Main muscles count as a full set, helping ones as half. Choose this week, or the average of the last four weeks, and tap a muscle to see what trained it.' ] },
    { id: 'recap', title: 'Monthly recap', feature: 'recap', words: 'month summary picture share story december podsumowanie miesiąca obrazek udostępnij', body: [
      'Your month as one picture: a bar for every week with a plate for every workout, what you lifted, the time, your muscles and your records. Food and body weight are on it as well, if you logged them. One tap on “Food” or “Body weight” under the picture takes them off, for example before you send it to someone.',
      'You find it at the end of Progress, Training. In the first week of a month, Today tells you that the last one is ready. The arrows at the top lead to earlier months.',
      'The picture is made on your phone. It goes nowhere unless you save it or send it.', ['open', 'Open this month', 'recap'] ] } ] },
  { title: 'Food', articles: [
    { id: 'meals', title: 'Logging what you eat', words: 'calories macros quick entry kalorie dodaj', body: [
      ['steps', 'Open Food and tap **Add** under a meal.', 'Search for a food, a brand or a recipe. What you often eat at this meal is at the top.', 'The plus logs the amount shown, which is what you had last time. A tap on the name lets you choose another amount: grams, slices, cups, tubs.'],
      '“Just calories” logs an energy value without a food, for a dinner at a restaurant. A meal’s menu copies it to other days or brings back an earlier one.',
      'The bar on top is your day: one full plate is 100 kcal. Protein is red, carbs are blue, fat is yellow, fibre is green. Dashed parts are planned but not eaten yet.' ] },
    { id: 'sections', title: 'Your meals, your way', words: 'breakfast lunch dinner meal 1 snacks posiłki śniadanie przekąski', body: [
      'In Settings, under Food, choose how a day is split: breakfast, lunch and dinner, numbered meals, the five Polish meals, one list for the whole day, or names of your own. With numbered meals, a day can have more than usual: once the last one has something in it, the next number shows up.',
      'The snacks section has its own switch. Nothing is lost when you change any of this. What you logged moves along, and a section that no longer exists stays visible on the days you used it.',
      ['open', 'Choose your meals', 'meal-setup'] ] },
    { id: 'targets', title: 'Daily targets', words: 'goal calories protein cel kalorie białko', body: [
      'The app can work out calories, protein, carbs and fat from your body, your activity and your aim, or you type them in. You can also have more carbs on the days you train. When you change your targets, past days keep the ones they had.',
      'Going over a target is information, not a mistake, and the app won’t scold you for it. Targets never go below 1,200 kcal or what your body needs at rest.',
      ['tip', 'The formulas are for healthy adults. Under 18, pregnant or breastfeeding, or with a medical condition or an eating disorder, get your targets from a doctor or dietitian.'], ['open', 'Open daily targets', 'targets'] ] },
    { id: 'nutrients', title: 'Vitamins and the rest', words: 'micronutrients minerals witaminy minerały', body: [
      '“Vitamins and more” under your day opens about 40 values, each with its goal, where it came from, what it does for training, and which foods have the most of it. The goals are the European reference values. You can set your own.',
      'Not every food has a figure for everything. Then the total says “at least”, because the rest is unknown, not zero.' ] },
    { id: 'foods', title: 'Foods and brand products', words: 'create product own produkt marka skyr chipsy', body: [
      'More than 800 plain foods, and more than 500 brand products with their barcodes, most of them from Polish shops. Make your own under Food, Foods: only the name is needed. Copy the values from the label, per 100 g, per 100 ml or per portion.',
      'Give a product its **brand** and the **kind of food** it is, so two kinds of skyr or crisps are easy to tell apart. The kind also fills in what a label leaves out, such as vitamins. Those values are marked with “about”.',
      'Under **Brands** you find all products of one maker.' ] },
    { id: 'scanner', title: 'Barcode scanner', words: 'scan camera EAN kod kreskowy skaner aparat', body: [
      'The scanner works without the internet. It knows the barcodes of the products in the app, and every one you teach it. Scan a pack it doesn’t know, say once what it is, and it will find it from then on. A food can have as many barcodes as you like.',
      ['list', 'Hold the phone about a hand’s width away, and use the light in a dark kitchen.', 'If the camera doesn’t work, take a photo of the barcode, or type the number under it.', 'Labels a shop prints itself, for cheese or meat, contain the weight or the price. The app recognises the same thing in another weight.'] ] },
    { id: 'recipes', title: 'Recipes', words: 'cook portions przepisy gotowanie porcje', body: [
      'A recipe is a list of ingredients, and GymTracker adds up its values. Change the number of portions and the amounts follow. Ingredients without values, like salt to taste, can be plain text.',
      'Cooked a whole pot? Weigh it once and enter the weight in the recipe. From then on you can log it by weight and not only by portion.' ] },
    { id: 'planner', title: 'Meal plan and shopping list', feature: 'planner', words: 'plan calendar shopping cart lista zakupów planowanie', body: [
      'Under Food, Plan, choose the days on the calendar: tap one, or drag the window and its ends for several. Then add food to all of them or to one meal.',
      ['list', 'Drag the grip on the right to move a food to another meal or day. The strip on the left swaps whole meals.', 'Menus copy, swap, clear or [[share|share]] a day.', 'Planned food waits in your log with a dashed line. Tap it when you ate it.'],
      'The shopping list collects what your plan needs, sorted by the parts of a shop, with recipes taken apart into ingredients. Tick things off, and you have three seconds to change your mind before they move to the basket. You can also scan a pack to tick it off, and send the list as text.' ] },
    { id: 'prices', title: 'Food prices', feature: 'prices', words: 'cost money price zloty euro budget protein ceny koszt pieniądze złoty budżet tanie białko', body: [
      'Enter what a food costs, for example 12.99 for 500 g. You can do that on its page, or for many foods in a row under Progress, Food, “What it cost”. From then on you see what a portion, a recipe and a day cost, and what 100 g of protein cost with that food.',
      'As long as something has no price, a total says “from”. The [[planner|shopping list]] adds up what it will cost. The currency is set in Settings, under Units and equipment.' ] },
    { id: 'supps', title: 'Supplements', feature: 'supps', words: 'creatine vitamin d omega magnesium pills tick kreatyna witamina suplementy tabletki', body: [
      'Add what you take under Food, with the amount as it says on the pack. It then waits on Today and under your meals to be ticked off, every day, on training days, or on the days you choose. If you take something twice a day, tap twice. One more tap takes it back.',
      ['list', 'Tap **Edit** to see how regular you were in the last 30 days.', 'A supplement can count towards your [[nutrients|vitamins and minerals]]: enter what one dose holds, from the label.', ...(android ? ['[[reminders|A reminder]] names what is still open that day.'] : [])],
      ['tip', 'The app doesn’t recommend any supplement or amount. Go by the label, and ask your doctor or pharmacist if you take medicine.'] ] },
    { id: 'water', title: 'Water', feature: 'water', words: 'drink glass woda szklanka', body: [
      'Glasses to tick under your meals. The size of a glass is set in Settings, under Food. Water you log as a food counts as well.' ] },
    { id: 'statistics', title: 'Food statistics', words: 'average week month charts średnia tydzień miesiąc statystyki', body: [
      'Under Progress, Food: a day, a week or a month at a time. You see averages against your targets, how evenly the days went, what stands out, vitamins and minerals, your meals, and which foods it came from. Tap the title to jump to any date.',
      'Averages leave out days without a log, and today until it is over. If you only logged half a day, “Leave that day out” takes it out of the averages. The menu shows everything as a table or saves it as a spreadsheet file.' ] } ] },
  { title: 'Weight', articles: [
    { id: 'weight', title: 'Weight tracker', feature: 'weight', words: 'scale trend average median waga trend średnia mediana', body: [
      'Weigh yourself a few times a week, ideally in the morning. Dots are what the scale said. The line is the trend, which evens out water, salt and what is in your stomach, and it is the better guide.',
      ['list', 'Weekly averages and medians, next to the week before.', 'Your pace per week, and with a goal the date you would get there.', 'Your strength for your weight, from your estimated one-rep max.', 'What you probably burn, from what you ate and how your weight moved. It needs a few weeks of both, and anything you forgot to log makes it too low.'] ] },
    { id: 'bodybar', title: 'Weight as a barbell', feature: 'bodybar', words: 'body weight bar plates sztanga talerze masa ciała', body: [
      'Draws your body weight as a loaded bar under Progress, Weight, with the bar and the plates of [[plates|your gym]]. It is there for fun, so it is off until you want it. It needs the [[weight|weight tracker]].' ] } ] },
  { title: 'Your data', articles: [
    { id: 'storage', title: 'Where your log is kept', words: 'offline storage space privacy pamięć miejsce', body: [
      android ? 'Only on this phone, inside the app. GymTracker has no permission to use the internet, so Android blocks every connection. Nothing goes into Google’s cloud backup either.' : 'Only on this device, inside the app. GymTracker works without a connection from the first visit on, and doesn’t go online by itself. The browser on your phone may look now and then whether the small file that starts the app has changed. That request says nothing about you, and it can’t be switched off from here.',
      ...(android ? ['The app keeps your log twice. If Android ever clears one of the two to free up space, the app fills it again from the other at the next start.'] : []),
      'Ten years of training four times a week and logging every meal take up about 12 MB. Photos come on top.',
      ['tip', android ? 'Uninstalling GymTracker, or clearing its data in the phone’s settings, deletes the log. A backup protects you from both. To update, install the new file over the old app.' : 'Deleting the app from your home screen, or clearing the data of your browser, can delete the log as well. A backup protects you from both.'] ] },
    { id: 'backup', title: 'Backup and restore', words: 'save file new phone lost kopia zapasowa przywróć nowy telefon', body: [
      'In Settings, under Your data, **Save a backup** puts everything into one file: log, plans, foods, recipes, photos and settings. Keep it somewhere else than on the phone, for example in a cloud drive or your mail. It isn’t locked with a password, so choose a place only you can open. GymTracker reminds you once a month. You can switch that off.',
      ['steps', 'On the new phone, install GymTracker. A backup from the web version works in the Android app, and the other way round.', 'Open Settings, tap **Restore** and choose the file.', '“Replace what’s here” puts everything back to how it was. “Only add what’s missing” keeps what is on the phone and adds the rest.'],
      'You see what is in the file before anything happens, and you can undo it.', ['open', 'Save a backup now', 'backup'] ] },
    { id: 'copies', title: 'Safety copies', words: 'undo mistake automatic kopie bezpieczeństwa', body: [
      'The app also keeps up to five copies on the phone by itself: one every week, one before each update, and one before you restore something. If something looks wrong, go back to one of them under Settings, Your data, Safety copies. They help against mistakes, but not when the phone is lost.' ] },
    { id: 'updates', title: 'Updates', words: 'new version aktualizacja wersja', body: android ? [
      'GymTracker can’t go online, so it doesn’t know about new versions. **Look for a newer version** in Settings opens the download page in your browser. Install the new file over the app you have: your log stays exactly as it is, and a safety copy is made first anyway.',
      ['tip', 'Don’t uninstall the old version first. That would delete your log.'] ] : [
      'GymTracker never updates by itself. Tap **Check for updates** in Settings when you want to. You see what is new, and only what changed is downloaded. Your log is not touched by an update, and a safety copy is made first anyway.',
      'If a download breaks off, nothing changes. If a new version ever fails to start, the app offers to go back to the one before, or to save your log as a file.' ] },
    { id: 'share', title: 'Export and import', words: 'send friend json share eksport import udostępnij', body: [
      'Every workout, program, exercise, recipe and food has **Share** in its menu, and so do the days of your meal plan. The file goes to a friend by message or mail, and they add it with **Import**. What it needs comes along, for example your own exercises in a workout.',
      'Under Settings, **Export and import**, you put several things into one file, with your weekly plan, the shopping list and parts of your log if you want. Nothing is added twice. A meal plan starts on the day the other person chooses, and their meals are matched to yours.',
      'Your log can also be saved as a spreadsheet for Excel, Numbers or Google Sheets.', ['open', 'Open Export and import', 'exchange'] ] },
    { id: 'delete', title: 'Deleting', words: 'remove reset usuń wszystko', body: [
      'Most deletions can be undone right away with the button in the message at the bottom. “Delete everything” in Settings can’t: it removes the log, the photos and the safety copies. Only your settings stay.',
      'Deleting a workout, a recipe or a food never changes the days you already logged with it. Ready-made items are only hidden, and can be brought back in Settings.' ] } ] },
  { title: 'The Android app', articles: [
    { id: 'android', title: 'What it is', words: 'apk install download update aplikacja android instalacja pobierz', body: [
      android ? 'You are using the Android app. It is the same GymTracker as the web version, with a few things a web page may not do. You find them in Settings, under Android extras.' : 'For Android phones there is GymTracker as an app file, called an APK. It is the same app, with a few things a web page may not do: it [[alarm|rings with the phone locked]], [[autobackup|saves backups by itself]], [[reminders|reminds you]] and has a [[widget|widget]] for the home screen.',
      'It has no permission to use the internet. Android itself blocks every connection, so nothing leaves the phone unless you send it.',
      ['steps', 'Open github.com/NormalDoctor/gymtracker in your browser and tap the download link for the Android app.', 'Open the file. Android asks once whether your browser may install apps. Allow it. If Google Play Protect wants to scan the app first, let it. On newer Samsung phones, Auto Blocker stops it: switch that off in the phone’s settings under Security and privacy, install GymTracker, and switch it on again.', 'Open GymTracker. To bring your log along, save a backup in the old app and restore it in the new one.'],
      'A newer version is installed the same way, over the one you have, and your log stays.' ] },
    { id: 'alarm', title: 'Rest alarm', words: 'ring lock screen sound vibrate notification ringtone headphones silent dzwonek alarm przerwa blokada', body: [
      'After each set the countdown appears on the lock screen and in the notifications, with what comes next. When the rest is over, the phone rings and vibrates, even if it is locked or you are in another app. “30 s more” and “Skip” work right there.',
      ['list', 'Without headphones it rings like an alarm clock: at the volume for alarms, and also when the phone is set to silent.', 'With headphones you hear it in them, on top of your music.', '“Ring until I stop it” goes on for up to a minute. Tap Stop, or touch the app.', 'Under Ringtone you can choose any alarm sound of your phone.', 'Sound and vibration can be switched off one by one, further down under Logging.'],
      'For timed exercises such as a plank it rings when you reach the target time. If it stays silent, [[maker|the phone may be holding GymTracker back]].', ...here('Open Settings', 'settings') ] },
    { id: 'unlock', title: 'Train without unlocking', words: 'lock screen pin fingerprint blokada ekran odblokowanie', body: [
      'Switch this on, and during a workout GymTracker opens on top of the lock screen. Press the power button, log your set, and put the phone away again, without a PIN or fingerprint. After the workout the phone is locked as usual.',
      ['tip', 'Whoever holds your phone during a workout can then use GymTracker and see your log. Everything else on the phone stays locked.'],
      'Xiaomi, Redmi and POCO phones [[maker|have to allow this first]].' ] },
    { id: 'maker', title: 'If your phone holds GymTracker back', words: 'xiaomi redmi poco hyperos miui samsung battery autostart sleeping apps oszczędzanie baterii autostart bateria nie dzwoni', body: [
      'To save power, some phones end apps in the background or keep them off the lock screen. If the rest alarm or a reminder doesn’t come, look in the phone’s settings, on the page about GymTracker. Hold its icon and tap the “i” to get there.',
      ['terms', ['Xiaomi, Redmi, POCO', 'Switch on Background autostart. Under Battery saver choose “No restrictions”. Under Other permissions allow Show on Lock screen. Under Notifications allow them on the lock screen.'], ['Samsung', 'Under Battery choose “Unrestricted”.'], ['Other phones', 'Under Battery allow GymTracker to run in the background without limits.']], ...(xiaomi ? [['open', 'Show the four switches', 'maker']] : []) ] },
    { id: 'autobackup', title: 'Automatic backup', words: 'folder save daily weekly kopia zapasowa automatyczna folder', body: [
      'Choose a folder on your phone once, and the app saves a full backup there every day, week or month. It keeps the newest five and touches nothing else in the folder. The files stay when the app is uninstalled, so you can restore from them.',
      ['tip', 'A folder on the phone doesn’t help when the phone is lost. Copy a backup to a computer or a cloud drive now and then.'] ] },
    { id: 'reminders', title: 'Reminders', words: 'notification time days train weigh food przypomnienie powiadomienia', body: [
      'Four reminders, each with its own time and days: to train, to weigh yourself, to log your food and to take your supplements. They come from the phone itself, also when GymTracker is closed.',
      ['list', 'Training: with the name of your next workout. With a weekly plan or a program it can follow the days of your plan. Optional workouts are left out, and nothing comes on days you have already trained.', 'Weigh-in: nothing comes on days you have already weighed yourself.', 'Food log: nothing comes if you logged something in the three hours before.', 'Supplements: with the names of what is still open that day.'], ...here('Open Reminders', 'reminders') ] },
    { id: 'widget', title: 'Home screen widget', words: 'size calories protein next workout widżet ekran główny', body: [
      'Shows the calories you have left today, your protein and your next workout. There are five sizes: 2 × 1, 2 × 2, 2 × 3, 4 × 1 and 4 × 2. You can stretch each of them to any other size: hold the widget, let go, and pull its edges. The larger ones also show carbs and fat, with buttons to start training, log food or scan.',
      'Add it in Settings under Home screen widget. Or hold an empty spot on your home screen, tap Widgets and look for GymTracker.' ] },
    { id: 'shortcuts', title: 'Shortcuts and files', words: 'icon long press open file skróty ikona plik', body: [
      'Hold the GymTracker icon on your home screen to start a workout, log food, scan a barcode or log your weight. You can drag each of them out as an icon of its own.',
      'A file someone sent you from GymTracker opens right in the app: tap it, or choose GymTracker under Share.' ] } ] },
  { title: 'All settings', articles: [
    { id: 'optional', title: 'Optional features', words: 'switch on off features funkcje', body: [
      'Switch off what you don’t use, and it disappears from every screen. Nothing you logged is lost, and it is all there when you switch it on again. Each of these has its own article, with the switch in it:',
      '[[suggestions|Weight suggestions]], [[programs|multi-week programs]], [[similar|similar exercises]], [[gyms|several gyms]], [[recap|monthly recap]], [[rpe|effort rating]], [[supps|supplements]], [[planner|meal plan and shopping list]], [[prices|food prices]], [[water|water]], [[weight|weight tracker]] and [[bodybar|weight as a barbell]].', ...(android ? ['What only the Android app can do has switches of its own, under Android extras.'] : []) ] },
    { id: 'settings', title: 'What each setting does', words: 'units pounds kilograms dark theme polish ustawienia jednostki ciemny', body: [
      ['terms', ['Previous values', '[[previous|Same workout or any workout.]]'], ['Usual rest', 'The rest new exercises start with.'], ['Workouts a week', 'Your goal for the loaded bar on Today, as long as you have no [[week|weekly plan]]. With one, the plan is the goal.'], ['Rest timer, sound, vibration, screen', '[[rest|See the rest timer.]]'], ['Your meals, snacks', '[[sections|How your day is split.]]'], ['Daily targets', '[[targets|Calories, protein and the rest.]]'], ['Size of a glass', 'For counting [[water|water]].'], ['Kilograms or pounds', 'Everything is shown in the unit you choose. You can switch any time, your numbers are kept exactly.'], ['Currency', 'For [[prices|food prices]].'], ['Empty barbell, plates in your gym', 'For the [[plates|plate calculator]]. If you train in more than one place, add [[gyms|another gym]].'], ['Appearance', 'Light, dark, or whatever your phone uses.'], ['Polish names', 'Shows the Polish name under the English one.'], ['Moving plates', 'Lets the [[looks|thematic plates]] move.'], ['Ready-made items', '[[ready|Hide them to see only your own.]]'], ['Remind me to save a backup', 'A line on Today when the last [[backup|backup]] is a month old.'], ['Android extras', 'Rest alarm, ringtone, training without unlocking, automatic backup, reminders and the widget. [[android|Only in the Android app.]]']] ] },
    { id: 'defaults', title: 'Restore the default settings', words: 'reset factory domyślne', body: [
      'The button at the very bottom of Settings puts every setting back to how it was at the start. Your log, workouts, recipes, foods and daily targets are not settings, so they stay. You can undo it right after.' ] } ] },
  { title: 'When something is wrong', articles: [
    { id: 'trouble', title: 'Help yourself', words: 'problem error bug space błąd nie działa', body: [
      ['terms', ['“Your last changes aren’t saved yet”', 'The phone is out of space, or its storage didn’t answer. Free some up, keep the app open, and tap “Try again”. What you entered is still there.'], ['“GymTracker couldn’t start”', 'Your log is still on the phone. Tap “Try again” first. If that doesn’t help, go back to the version before, or save your log as a file and restore it later.'], ...(android ? [] : [['The log is empty after installing on an iPhone', 'The installed app has a log of its own. [[install|Bring yours over with a backup.]]']]), ['No sound when the rest is over', android ? 'Check the volume for alarms, and with headphones the one for music. “Rest alarm” and “Sound when rest is over” have to be on in Settings. Some phones also [[maker|hold apps back to save power]].' : 'Check the silent switch and the volume, and keep GymTracker on the screen.'], ['The camera doesn’t open', 'Allow it for GymTracker in the settings of your phone, or use a photo or the number.'], ['A file won’t open', 'Files from GymTracker end in .json or .txt. If it came in a message, save it on your phone first, then choose it.']] ] } ] },
];
export const ARTICLES = GUIDE.flatMap(c => c.articles);
// Where the food values, drawings and tools come from.
export const CREDITS = 'Exercise drawings by Everkinetic (CC BY-SA 4.0, resized). Body diagram by Hicham Elabbassi (MIT). Icons by Lucide (ISC). Typeface: Archivo by Omnibus-Type (OFL). Food values: Anses, Ciqual French food composition table 2025 (Etalab open licence), and the food composition tables of the US Department of Agriculture. Brand products and their barcodes: Open Food Facts and its contributors (Open Database License). Barcode reader: ZXing-C++ (Apache 2.0) through zxing-wasm by Ze-Zheng Wu (MIT). Built with Preact (MIT) and HTM (Apache 2.0). Reference intakes: European Food Safety Authority. GymTracker gives general information about training and food, not medical advice.';
