import {describe, it, expect } from 'vitest'
import { copyObject } from '@src/utils/object-processing'

import iskandar from '@src/fixtures/iskandar.json'

describe('add function', () => {
    const hero1 = {
        name: 'Iskandar',
        class: 'Rider',
        weapons: [
            'Aionian Hetairoi',
            'Grand Chariot',
        ],
        stats: {
            atk: 10,
            def: 7
        }
    }
    it('copies objects', () => {
        const hero2 = copyObject(hero1)
        expect(hero2.weapons.length).toBe(2)
        expect(hero2.weapons[1]).toBe('Grand Chariot')
        expect(hero2.stats.atk).toBe(10)
        expect(hero1.name).toBe(hero2.name)
    })
    it('keeps values apart', () => {
        const hero2 = copyObject(hero1)
        hero2.class = 'Berserker'
        hero2.stats.atk = 12
        hero2.stats.def = 4

        expect(hero1.class).toBe('Rider')
        expect(hero2.class).toBe('Berserker')
        expect(hero1.stats.atk).toBe(10)
        expect(hero2.stats.atk).toBe(12)
    })
    it('copies and modifies JSON files', () => {
        const berserker = copyObject(iskandar)
        berserker.class = 'Berserker'
        berserker.stats.atk = 12
        berserker.stats.def = 4

        expect(iskandar.class).toBe('Rider')
        expect(berserker.class).toBe('Berserker')
        expect(iskandar.stats.atk).toBe(7)
        expect(berserker.stats.atk).toBe(12)
    })
})
