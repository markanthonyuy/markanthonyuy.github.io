import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { geoContains } from 'd3-geo'
import * as data from '../app/data.ts'

test('each family destination has a distinct map feature and an inland focus point', () => {
  assert.equal(data.travels.length, 23)
  assert.ok(data.travels.some(place => place.id === 'PHL' && place.name === 'Philippines'))
  const { features } = JSON.parse(readFileSync(new URL('../public/assets/world.json', import.meta.url)))
  assert.equal(new Set(data.travels.map(place => place.id)).size, data.travels.length)
  for (const place of data.travels) {
    const country = features.find(f => f.id === place.id)
    assert.ok(country && geoContains(country, place.center), place.name)
  }
})
