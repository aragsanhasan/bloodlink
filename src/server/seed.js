import { meta } from '../shared/schema.js';
import { isoInDays } from '../shared/dates.js';

const rows = [["Donor 1","donor","O-","Hargeisa",-120],["Donor 2","donor","A+","Hargeisa",-20],["Donor 3","donor","B+","Berbera",-200],["Request 1","request","A+","Hargeisa",2],["Request 2","request","O-","Berbera",1]];

export function seedItems() {
  return rows.map((row, index) => {
    const item = { id: String(index + 1) };
    meta.fields.forEach((field, i) => {
      item[field.key] = field.type === 'date' ? isoInDays(row[i]) : row[i];
    });
    return item;
  });
}
