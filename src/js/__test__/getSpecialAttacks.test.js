import getSpecialAttacks from '../getSpecialAttacks.js';

describe('getSpecialAttacks', () => {
  const character = {
    special: [
      {
        id: 1,
        name: 'Атака 1',
        icon: 'icon1.png',
        description: 'Описание 1',
      },
      {
        id: 2,
        name: 'Атака 2',
        icon: 'icon2.png',
      },
    ],
  };

  it('возвращает массив объектов с полями id, name, description, icon', () => {
    const result = getSpecialAttacks(character);
    expect(result).toEqual([
      {
        id: 1,
        name: 'Атака 1',
        description: 'Описание 1',
        icon: 'icon1.png',
      },
      {
        id: 2,
        name: 'Атака 2',
        description: 'Описание недоступно',
        icon: 'icon2.png',
      },
    ]);
  });

  it('не изменяет исходный объект', () => {
    const original = JSON.stringify(character);
    getSpecialAttacks(character);
    expect(JSON.stringify(character)).toBe(original);
  });

  it('возвращает пустой массив, если special пустой', () => {
    expect(getSpecialAttacks({ special: [] })).toEqual([]);
  });
});
