// The brand field: a brand that exists shows that it does, also once its name is complete.
import { kit } from './kit.mjs';
const t = await kit('brand'), { p, ok, btn, tab, go, sheet, wait, run } = t;
const chips = () => p.locator('.chips.tips').first().locator('.chip').evaluateAll(l => l.map(b => ({ text: b.textContent.trim().replace(/\s+/g, ' '), on: b.getAttribute('aria-pressed') }))), names = async () => (await chips()).map(c => c.text);
const type = async (id, text) => { await p.locator(id).fill(text); await wait(250); };
await tab('Food'); await go('food-edit');
const has = await run(({ F }) => Object.fromEntries(F.brands().map(b => [b.name, b.list.length])));
await type('#food-brand', 'AH'); let c = await chips();
ok(c[0].text === `AH${has.AH} products` && c[0].on === 'true', `AH in full comes first, with a tick and its products: ${JSON.stringify(c)}`);
ok(c.length > 1 && c[1].text === 'AH Terra' && c[1].on === null, 'AH Terra stays next to it'); await t.shot('full');
await type('#food-brand', 'ah'); c = await chips(); ok(c[0].text.startsWith('AH') && c[0].on === 'false', 'in small letters it is there, not chosen yet'); await p.locator('.chips.tips .chip').first().click(); await wait(200);
ok(await p.locator('#food-brand').inputValue() === 'AH' && (await chips())[0].on === 'true', 'a tap takes the spelling the app knows, and the tick shows');
await type('#food-brand', 'Albert Heijn'); c = await chips(); ok(c[0].text === `AHAlbert Heijn, ${has.AH} products` && c[0].on === 'false', `the full name of a shop leads to its brand: ${JSON.stringify(c)}`); await t.shot('shop');
await type('#food-brand', 'heijn'); ok((await names())[0] === 'AH', 'a later word of the name is enough'); await type('#food-brand', 'oetker'); ok((await names()).includes('Dr. Oetker'), 'Oetker finds Dr. Oetker');
await type('#food-brand', 'a'); c = await names(); ok(c[0] === 'AH' && c.every((n, i) => !i || has[n] <= has[c[i - 1]]), `big brands come first: ${c}`);
await type('#food-brand', 'Milka'); c = await chips(); ok(c.length === 1 && c[0].on === 'true' && c[0].text === `Milka${has.Milka} products`, 'a brand without longer namesakes shows too');
await type('#food-brand', 'Nowhere Foods'); ok(await p.locator('.chips.tips').count() === 0 && (await t.body()).includes('A new brand. No product has it yet.'), 'an unknown one says that it is new'); await t.shot('new');
await type('#food-brand', ''); ok(!(await t.body()).includes('A new brand'), 'an empty field says nothing');
// A new ingredient of a recipe has the same field
await p.evaluate(() => sessionStorage.clear()); await p.reload(); await wait(700); await tab('Food'); await go('recipe-edit'); await btn('Add an ingredient').click(); await wait(500); await p.locator('.sheet #search').fill('Kokosmelk zelf gemaakt'); await wait(300);
await sheet().getByRole('button', { name: /^Create/ }).click(); await wait(500); await btn("It's a brand product").click(); await wait(200); await type('#new-brand', 'AH'); c = await chips();
ok(c[0].text === `AH${has.AH} products` && c[0].on === 'true', 'also for a new ingredient of a recipe'); await t.shot('recipe'); await p.locator('.sheet .chips.tips .chip', { hasText: 'AH Terra' }).click(); await wait(200); ok(await p.locator('#new-brand').inputValue() === 'AH Terra' && (await chips())[0].on === 'true', 'the other brand can be picked as before');
await t.end();
