// The ready-made recipes. Values per portion are worked out from the ingredients.
// @id|name|Polish name|colour|portions|minutes|tags    - food amount unit|note    > step    ! tip
const TEXT = `
@oats-skyr|Oats with skyr and blueberries|Owsianka ze skyrem i borówkami|blue|1|10|breakfast,quick,veg
- c32140 60 g
- c19041 200 ml
- lsky 150 g
- c13028 80 g
- c15005 15 g|chopped
- c31008 1 tsp
> Bring the oats and milk to a gentle boil and stir for 3 to 4 minutes, until thick.
> Take the pan off the heat and stir in half of the skyr.
> Top with the rest of the skyr, the blueberries, walnuts and honey.
! Before morning training leave out the walnuts. It sits lighter.

@overnight-oats|Overnight oats with whey and raspberries|Nocna owsianka z odżywką i malinami|red|1|5|breakfast,quick,protein,veg
- c32140 60 g
- lwpc 1 scoop
- c15047 1 tbsp
- c19041 200 ml
- c13015 80 g
> Shake the whey with the milk until there are no lumps.
> Stir in the oats and chia seeds, and leave in the fridge overnight.
> Add the raspberries in the morning. Thin with a splash of milk if you like it looser.
! Keeps for two days in a closed jar, so make two at once.

@twarozek|Curd cheese with radish and chives|Twarożek z rzodkiewką i szczypiorkiem|green|2|10|breakfast,quick,protein,veg
- ltwp 1 pack
- c19593 80 g
- c20045 8 piece|diced
- c11003 3 tbsp
- c11017 2 pinch
- c11015 2 pinch
- c7106 4 slice
> Mash the curd cheese with the yoghurt until creamy.
> Fold in the radishes and chives, and season with salt and pepper.
> Serve on the bread.

@jajecznica|Scrambled eggs on rye bread|Jajecznica z chlebem żytnim|yellow|1|10|breakfast,quick,veg
- c22000 3 medium
- c16400 1 tsp
- c11003 1 tbsp
- c7106 2 slice
- c20385 1 medium
- c11017 1 pinch
> Melt the butter over low heat.
> Add the beaten eggs and push them slowly from the edge to the middle until just set.
> Season, sprinkle with chives and serve with the bread and sliced tomato.

@curd-pancakes|Curd cheese pancakes with strawberries|Placuszki twarogowe z truskawkami|yellow|2|25|breakfast,protein,veg
- ltwc 1 pack
- c22000 2 medium
- c32140 80 g
- c13005 1 medium
- c11046 1 tsp
- c17130 1 tbsp
- c13014 200 g
- lsky 150 g
> Blend the curd cheese, eggs, oats, banana and baking powder into a thick batter. Let it rest for 5 minutes.
> Heat the oil in a non-stick pan. Fry small pancakes over medium heat, about 3 minutes on each side.
> Serve with the skyr and sliced strawberries.
! Cold leftovers make a good snack after training.

@shakshuka|Shakshuka with feta|Szakszuka z fetą|red|2|25|breakfast,veg
- c22000 4 medium
- c20137 1 can
- c20087 1 medium
- c20034 1 medium
- c11000 2 clove
- c17270 1 tbsp
- c12061 60 g
- c11049 1 tsp
- c11042 1 tsp
- c11014 2 tbsp
- c11017 2 pinch
> Soften the chopped onion and pepper in the oil for 8 minutes. Add the garlic and spices for the last minute.
> Pour in the tomatoes, season, and simmer for 8 minutes until thick.
> Make four hollows, crack in the eggs, cover and cook for 5 to 6 minutes, until the whites are set.
> Crumble the feta over the top and finish with parsley.

@spinach-omelette|Omelette with spinach and feta|Omlet ze szpinakiem i fetą|green|1|10|breakfast,quick,protein,veg
- c22000 3 medium
- c20059 60 g
- c12061 40 g
- c17270 1 tsp
- c20172 100 g
- c7106 1 slice
> Wilt the spinach in the oil for a minute and take it out.
> Pour in the beaten eggs and let them set over medium heat.
> Add the spinach and feta, fold the omelette and give it one more minute. Serve with the tomatoes and bread.

@banana-shake|Banana and peanut butter shake|Koktajl z bananem i masłem orzechowym|yellow|1|5|snack,quick,protein,veg
- c19041 300 ml
- lwpc 1 scoop
- c13005 1 medium
- c15202 1 tbsp
- c32140 30 g
> Blend everything for 30 seconds, until smooth.
! An easy way to add calories when you're trying to gain and can't face another plate.

@chicken-rice-broccoli|Chicken, rice and broccoli|Kurczak z ryżem i brokułem|blue|2|30|main,protein
- c36017 400 g
- c9100 150 g
- c20057 1 whole
- c17130 1.5 tbsp
- c11000 2 clove
- c11104 2 tbsp
- c11049 1 tsp
- c11015 2 pinch
> Cook the rice.
> Cut the chicken into strips, season with paprika and pepper, and brown it in the oil for 6 to 8 minutes.
> Steam the broccoli for 4 to 5 minutes. It should still have some bite.
> Add the garlic and soy sauce to the chicken for the last minute. Serve over the rice with the broccoli.
! Doubles well. Keeps for three days in the fridge.

@turkey-buckwheat|Turkey with buckwheat and mushrooms|Indyk z kaszą gryczaną i pieczarkami|green|2|35|main,protein
- c36304 350 g
- s20009 140 g
- c20056 300 g
- c20034 1 medium
- c17130 1 tbsp
- s01055 60 g
- c11093 2 tbsp
- c11017 2 pinch
- c11015 2 pinch
> Cook the buckwheat.
> Brown the diced turkey in half of the oil and set it aside.
> Fry the onion and mushrooms in the rest of the oil until the water has gone and they start to colour.
> Return the turkey, stir in the sour cream, season and warm through. Finish with dill and serve over the buckwheat.

@chilli|Chilli con carne with rice|Chili con carne z ryżem|red|4|50|main,protein,batch
- c6250 500 g
- c20524 2 can
- c20137 2 can
- c20087 2 medium
- c20034 2 medium
- c11000 3 clove
- c20268 2 tbsp
- c17130 1 tbsp
- c11042 2 tsp
- c11049 2 tsp
- c11088 2 pinch
- c11017 4 pinch
- c9100 240 g
> Brown the mince in the oil over high heat. Add the onion and peppers and cook for 8 minutes.
> Stir in the garlic, spices and tomato paste for a minute.
> Add the tomatoes and drained beans and simmer without a lid for 25 minutes.
> Cook the rice and serve.
! Freezes well for three months.

@baked-salmon|Baked salmon with potatoes and green beans|Łosoś z piekarnika z ziemniakami i fasolką|yellow|2|40|main
- c26036 300 g
- c4008 600 g
- c20061 300 g
- c17270 1.5 tbsp
- c13009 0.5 piece
- c11093 2 tbsp
- c11017 3 pinch
- c11015 2 pinch
> Heat the oven to 200 °C. Toss the potatoes, cut into wedges, with two thirds of the oil and some salt, and bake for 20 minutes.
> Lay the salmon on the same tray, brush with the rest of the oil and bake for another 12 to 14 minutes.
> Boil the beans for 6 minutes.
> Serve with dill and lemon.
! One portion covers fish omega-3 for several days.

@tuna-pasta|Pasta with tuna and tomatoes|Makaron z tuńczykiem i pomidorami|red|2|20|main,quick,protein
- c9870 180 g
- c26039 2 can
- c20260 400 g
- c13032 10 piece
- c11000 2 clove
- c17270 1 tbsp
- c11035 1 tsp
- c12120 20 g
> Cook the pasta and keep a cup of the water.
> Warm the garlic in the oil, add the passata and oregano, and simmer for 8 minutes.
> Stir in the drained tuna and olives, then the pasta with a splash of its water.
> Serve with parmesan.

@bigos|Lean bigos|Chudy bigos|steel|6|120|main,batch,polish
- s11439 1000 g
- c20116 500 g
- s10024 500 g|diced
- s07916 200 g|sliced
- c20056 200 g
- c13042 10 piece
- c20034 2 medium
- c20268 2 tbsp
- c17130 1 tbsp
- c11034 2 tsp
- c11053 3 leaf
- c11015 4 pinch
> Rinse the sauerkraut if it is very sour. Simmer it with the shredded cabbage, bay leaves and a glass of water for 40 minutes.
> Brown the pork in the oil, then the sausage, onion and mushrooms. Add them to the pot.
> Stir in the prunes, tomato paste, marjoram and pepper. Cook over low heat for another hour and stir now and then.
! Better the next day, and it freezes well.

@golabki|Cabbage rolls with turkey|Gołąbki z indykiem|green|6|100|main,batch,polish
- c20116 1200 g|one head
- s05305 600 g
- c9100 150 g
- c20034 1 medium
- c22000 1 medium
- c20260 700 g
- c17130 1 tbsp
- c11034 1 tsp
- c11017 6 pinch
- c11015 4 pinch
> Boil the whole cabbage for 10 minutes and peel off 12 leaves. Shave down the thick veins.
> Cook the rice until it is half done. Mix it with the mince, fried onion, egg, marjoram, salt and pepper.
> Roll the filling into the leaves and pack them tightly in a pot lined with the leftover cabbage.
> Pour over the passata and a glass of water, cover and simmer for 60 minutes.

@goulash|Beef goulash with pearl barley|Gulasz wołowy z kaszą pęczak|red|4|130|main,protein,batch,polish
- c6231 600 g
- c20034 2 medium
- c20087 2 medium
- c20268 2 tbsp
- c11000 3 clove
- c17130 1.5 tbsp
- c11049 3 tsp
- c9436 1 tbsp
- c25948 500 ml
- c9321 260 g
- s11941 4 medium|to serve
- c11017 4 pinch
> Dust the beef with flour and brown it in batches in the oil.
> Soften the onion in the same pot, then add the garlic, paprika and tomato paste for a minute.
> Return the beef, pour in the stock, cover and simmer for 90 minutes. Add the peppers for the last 20.
> Cook the barley and serve with the pickled cucumbers.

@chicken-curry|Chicken and chickpea curry|Curry z kurczakiem i ciecierzycą|yellow|4|35|main,protein,batch
- c36017 600 g
- c20532 1 can
- c18041 300 g
- c20137 1 can
- c20059 1 pack
- c20034 1 medium
- c11000 3 clove
- c11074 10 g
- c11005 4 tsp
- c17130 1 tbsp
- c11017 4 pinch
- c9119 260 g
> Fry the onion in the oil until golden. Add the garlic, ginger and curry powder for a minute.
> Add the diced chicken and brown it on all sides.
> Pour in the tomatoes and coconut milk, add the chickpeas and simmer for 15 minutes.
> Stir in the spinach until it wilts, season, and serve with the cooked rice.

@red-lentil-dal|Red lentil dal|Dal z czerwonej soczewicy|yellow|4|30|main,vegan,veg,batch
- c20535 300 g
- c20137 1 can
- c18041 200 g
- c20059 200 g
- c20034 1 medium
- c11000 3 clove
- c11074 10 g
- c11005 3 tsp
- c11089 1 tsp
- c17130 1 tbsp
- c11017 5 pinch
- c9119 200 g
> Fry the onion in the oil. Add the garlic, ginger, curry powder and turmeric for a minute.
> Add the rinsed lentils, tomatoes, coconut milk and 700 ml of water. Simmer for 18 minutes, stirring now and then.
> Stir in the spinach and salt, and serve with the cooked rice.
! The turmeric and tomatoes stain, so skip the white T-shirt.

@beef-noodles|Beef stir-fry with rice noodles|Wołowina z warzywami i makaronem ryżowym|red|2|20|main,quick,protein
- c6111 300 g
- c9900 140 g
- c20057 200 g
- c20087 1 medium
- c20009 1 medium
- c11104 3 tbsp
- c17400 1 tsp
- c17130 1 tbsp
- c11000 2 clove
- c11074 8 g
- c15010 1 tbsp
> Soak the noodles as the pack says.
> Slice the beef thinly and sear it in the rapeseed oil over very high heat for 2 minutes. Take it out.
> Stir-fry the vegetables for 4 minutes and add the garlic and ginger at the end.
> Return the beef, add the noodles, soy sauce and sesame oil, and toss for a minute. Top with the sesame seeds.

@oven-schnitzel|Oven-baked chicken cutlet with cucumber salad|Kotlet z piekarnika z mizerią|yellow|2|45|main,protein,polish
- c36017 350 g
- c22000 1 medium
- c7500 40 g
- c9436 20 g
- c17130 1.5 tbsp
- c4008 500 g
- c20019 2 medium
- c19593 120 g
- c11093 3 tbsp
- c11017 4 pinch
- c11015 2 pinch
> Heat the oven to 210 °C. Boil the potatoes.
> Flatten the chicken, season it, and coat it in flour, beaten egg and breadcrumbs. Brush with the oil.
> Bake for 18 to 20 minutes on a hot tray. Turn once.
> Slice the cucumbers thinly, salt them, squeeze out the water and mix with the yoghurt and half of the dill. Use the rest on the potatoes.

@turkey-meatballs|Turkey meatballs in tomato sauce with pasta|Pulpety z indyka w sosie pomidorowym z makaronem|blue|3|40|main,protein
- s05305 500 g
- c22000 1 medium
- c7500 30 g
- c20260 600 g
- c20034 1 medium
- c11000 2 clove
- c17270 1 tbsp
- c9810 240 g
- c12120 30 g
- c11035 1 tsp
- c11017 4 pinch
> Mix the mince with the egg, breadcrumbs, half of the grated onion and the salt. Roll 18 balls.
> Brown them in the oil and take them out. Fry the rest of the onion and the garlic in the same pan.
> Add the passata and oregano, return the meatballs and simmer for 15 minutes.
> Serve with the cooked pasta and parmesan.

@pierogi-ruskie|Pierogi with potato and curd cheese|Pierogi ruskie|steel|5|90|main,veg,batch,polish
- c9436 450 g
- c4008 500 g
- ltwp 300 g
- c20034 2 medium
- c16400 20 g
- c17130 2 tbsp
- c11017 6 pinch
- c11015 4 pinch
> Knead the flour with a pinch of salt, half of the oil and about 230 ml of hot water. Rest the dough for 30 minutes under a bowl.
> Boil and mash the potatoes. Mix with the curd cheese, half of the fried onion, salt and plenty of pepper.
> Roll the dough thin, cut circles, fill and seal them. You should get about 45.
> Boil in salted water for 3 minutes after they float. Serve with the butter and the rest of the onion.
! Nine pieces are one portion.

@leczo|Pepper and courgette stew with sausage|Leczo z kiełbasą|red|4|45|main,batch,polish
- c20087 3 medium
- c20168 1 medium
- c20020 2 medium
- c20137 2 can
- c20034 2 medium
- s07916 250 g
- c11000 3 clove
- c11049 3 tsp
- c17130 1 tbsp
- c11017 3 pinch
- c7125 8 slice
> Brown the sliced sausage in the oil and take it out.
> Soften the onion and peppers in the fat for 10 minutes. Add the courgette for 5 more.
> Stir in the garlic, paprika and tomatoes, return the sausage and simmer for 15 minutes.
> Serve with the bread.

@tofu-stir-fry|Tofu with vegetables and brown rice|Tofu z warzywami i brązowym ryżem|green|2|35|main,vegan,veg
- c20904 2 pack
- c9102 140 g
- c20087 1 medium
- c20020 1 medium
- c20009 1 medium
- c11104 3 tbsp
- c4090 1 tbsp
- c17130 1.5 tbsp
- c11000 2 clove
- c11074 8 g
- c15010 1 tbsp
> Cook the rice.
> Press the tofu dry, cube it, toss in the starch and fry in two thirds of the oil until crisp on all sides.
> Stir-fry the vegetables in the rest of the oil for 5 minutes. Add the garlic and ginger.
> Return the tofu, pour in the soy sauce and toss. Serve over the rice with the sesame seeds.

@chicken-soup|Chicken soup with noodles|Rosół z kurczaka z makaronem|yellow|6|120|soup,batch,polish
- c36024 700 g|on the bone, about 1 kg
- c20009 3 medium
- c20181 1 medium
- c20055 100 g
- c20039 1 medium
- c20034 1 medium|charred
- c9821 200 g
- c11014 4 tbsp
- c11053 2 leaf
- c11017 10 pinch
- c11015 2 pinch
> Cover the chicken with 2.5 litres of cold water, bring it slowly to a simmer and skim off the foam.
> Add the vegetables, bay leaves, salt and pepper, and simmer very gently for 90 minutes. Don't let it boil hard.
> Strain, pull the meat off the bones and slice the carrots back in.
> Serve with the cooked noodles and parsley.

@tomato-soup|Tomato soup with rice|Zupa pomidorowa z ryżem|red|4|40|soup,batch,veg,polish
- c20260 700 g
- c25948 1000 ml
- c20009 2 medium
- c20034 1 medium
- c16400 1 tbsp
- s01055 100 g
- c9100 140 g
- c11014 3 tbsp
- c11017 3 pinch
> Soften the grated carrot and onion in the butter.
> Add the stock and passata and simmer for 20 minutes.
> Mix the sour cream with a ladle of hot soup, then stir it into the pot so it doesn't split.
> Serve with the cooked rice and parsley.

@pea-soup|Split pea soup with potatoes|Grochówka|green|6|90|soup,batch,polish
- c20515 400 g
- c4008 400 g
- s07916 200 g
- c20009 2 medium
- c20034 1 medium
- c11000 3 clove
- c17130 1 tbsp
- c11034 3 tsp
- c11053 2 leaf
- c11017 8 pinch
- c11015 3 pinch
> Rinse the peas and simmer them in 2 litres of water with the bay leaves for 40 minutes.
> Brown the diced sausage and onion in the oil.
> Add them to the pot with the potatoes and carrots, and cook for 25 minutes until the peas fall apart.
> Season with garlic, marjoram, salt and pepper.

@zurek|Sour rye soup with white sausage|Żurek z białą kiełbasą i jajkiem|steel|4|60|soup,main,polish
- c9533 60 g|for the sour starter, or use 500 ml of bottled żurek
- c30110 4 piece
- c28502 60 g|cubed
- c4008 500 g|cubed
- c20009 1 medium
- c20034 1 medium
- c11000 4 clove
- c22000 4 medium|hard-boiled
- lsc18 4 tbsp
- c11016 2 tsp
- c11034 3 tsp
- c11053 2 leaf
- c11017 4 pinch
- c11015 2 pinch
> Five days ahead, mix the flour with 500 ml of lukewarm boiled water and 2 crushed garlic cloves in a clean jar. Cover with a cloth and stir once a day, until it smells pleasantly sour.
> Simmer the sausages, bacon, carrot, onion and bay leaves in 1.2 litres of water for 25 minutes. Take the sausages out and slice them.
> Cook the potatoes in the broth for 15 minutes until soft.
> Stir in the starter, the rest of the garlic and the marjoram, and simmer for 5 minutes.
> Mix the sour cream with a ladle of soup before stirring it in. Season with horseradish, salt and pepper.
> Serve with the sausage and a halved egg in each bowl.
! Bottled żurek skips the five days. If you make your own starter and see any mould, throw it out.

@cottage-tomato|Cottage cheese with tomato and pumpkin seeds|Serek wiejski z pomidorem i pestkami dyni|green|1|5|snack,quick,protein,veg
- s01012 1 tub
- c20385 1 medium
- c15064 1 tbsp
- c11003 1 tbsp
- c7106 1 slice
- c11015 1 pinch
> Dice the tomato and put it on the cottage cheese.
> Add the chives, pumpkin seeds and pepper. Eat with the bread.

@chicken-wrap|Chicken and hummus wrap|Tortilla z kurczakiem i hummusem|blue|1|10|main,snack,quick,protein
- c7815 1 piece
- c36018 120 g
- c25621 40 g
- c20019 60 g
- c20087 0.5 medium
- c20272 1 handful
> Warm the tortilla for 20 seconds in a dry pan and spread it with hummus.
> Add the sliced chicken, vegetables and leaves. Roll it up tightly.

@skyr-granola|Skyr with fruit and granola|Skyr z owocami i granolą|blue|1|5|snack,breakfast,quick,protein,veg
- lsky 200 g
- c13021 1 piece
- c13014 100 g
- c32145 30 g
> Put the skyr in a bowl, top with the sliced fruit and add the granola last so it stays crisp.

@protein-cheesecake|Light baked cheesecake|Sernik wysokobiałkowy|yellow|8|75|snack,protein,veg,batch,polish
- ltwc 1000 g|ground twice, or from a tub
- c22000 4 medium
- lwpc 60 g|vanilla
- lery 100 g
- c4090 3 tbsp
- lsky 150 g
- c11065 2 tsp
- c13015 200 g
> Heat the oven to 160 °C. Blend everything except the raspberries until smooth.
> Pour into a lined 22 cm tin and bake for 55 minutes. The middle should still wobble.
> Switch off the oven, open the door a little and let the cake cool inside for an hour. Chill overnight.
> Top with the raspberries.

@oat-bars|Oat and banana bars|Batony owsiane z bananem|yellow|10|40|snack,vegan,veg,batch
- c32140 250 g
- c13005 3 medium
- c15202 80 g
- c13046 60 g
- c15011 40 g
- c15034 2 tbsp
- c11025 2 tsp
> Heat the oven to 175 °C. Mash the bananas with the peanut butter.
> Mix in everything else and press firmly into a lined tin, about 20 by 20 cm.
> Bake for 25 minutes until golden. Cool completely, then cut into 10 bars.
! Two bars an hour before training work well.
`;

export const TAGS = { breakfast: 'Breakfast', main: 'Main meals', soup: 'Soups', snack: 'Snacks', protein: 'High protein', quick: '20 minutes', veg: 'Vegetarian', vegan: 'Vegan', batch: 'Cook ahead', polish: 'Polish' };
export const PRESET_RECIPES = TEXT.trim().split(/\n(?=@)/).map(block => {
  const r = { preset: true, items: [], steps: [], notes: '' };
  for (const l of block.split('\n')) {
    const t = l.slice(2).trim();
    if (l[0] === '@') { const [id, name, pl, color, serves, time, tags] = l.slice(1).split('|'); Object.assign(r, { id, name, pl, color, serves: +serves, time: +time, tags: tags.split(',') }); }
    if (l[0] === '-') { const [a, note = ''] = t.split('|'), [f, q, ...u] = a.split(' '); r.items.push({ id: `${r.id}-${r.items.length}`, f, q: +q, u: u.join(' '), note }); }
    if (l[0] === '>') r.steps.push(t);
    if (l[0] === '!') r.notes = t;
  }
  return r;
});
