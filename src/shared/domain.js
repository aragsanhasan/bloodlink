import { daysUntil } from './dates.js';

const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const sum = (list, key) => list.reduce((total, x) => total + Number(x[key] || 0), 0);

function evaluate(x, all) {
    const fits = (d, r) => {
      const abo = (g) => g.slice(0, -1).replace('O', '');
      return [...abo(d)].every((a) => abo(r).includes(a)) && (d.endsWith('-') || r.endsWith('+'));
    };
    const rested = (d) => -daysUntil(d.on) >= 90;
    if (x.role === 'donor') {
      const can = all.filter((o) => o.role === 'request' && fits(x.group, o.group));
      return { score: rested(x) ? 40 + can.length * 20 : 10, label: rested(x) ? 'Available' : 'Resting', tips: [`Compatible with ${can.length} open request(s)`] };
    }
    const donors = all.filter((o) => o.role === 'donor' && rested(o) && fits(o.group, x.group));
    const near = donors.filter((o) => same(o.city, x.city));
    return { score: 90 - Math.max(daysUntil(x.on), 0) * 10, label: near.length ? 'Donor nearby' : donors.length ? 'Donor in other city' : 'No donor yet', tips: donors.map((d) => `${d.person} (${d.group}), ${d.city}`) };
  }

function insights(all) {
    return [`${all.filter((x) => x.role === 'donor').length} donor(s) registered`, `${all.filter((x) => x.role === 'request').length} open request(s)`, 'Always confirm compatibility with a medical lab'];
  }

export function score(item, all) {
  const result = evaluate(item, all);
  return { ...result, score: clamp(result.score) };
}

export { insights };
