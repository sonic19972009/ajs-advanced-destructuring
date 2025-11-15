import { getSpecialAttacks } from './js/getSpecialAttacks.js';

const character = {
  special: [
    { id: 8, name: 'Двойной выстрел', icon: 'http://...', description: 'Двойной урон' },
    { id: 9, name: 'Нокаутирующий удар', icon: 'http://...' },
  ],
};

const attacks = getSpecialAttacks(character);
console.log(attacks);
