import { geoContains, geoDistance, geoGraticule, geoOrthographic, geoPath } from 'd3-geo'
import type { FeatureCollection } from 'geojson'
import { travels, type Destination } from '../data'

export type Center = [number, number]
const markerRadius = 2.8
const grid = geoGraticule().step([20, 20])()
const visited = new Map(travels.map(place => [place.id, place]))

// Use the same 400-unit coordinate system for the drawing and hit testing.
function project([lon, lat]: Center) {
  return geoOrthographic().translate([200, 200]).scale(200).rotate([-lon, -lat])
}

export function destinationAt(world: FeatureCollection, center: Center, point: Center) {
  if (Math.hypot(point[0] - 200, point[1] - 200) > 200) return
  const projection = project(center)
  const location = projection.invert!(point)
  if (!location) return

  // Give small islands and countries such as Singapore a usable touch target.
  let nearest: Destination | undefined
  let distance = 10
  for (const place of travels) {
    if (geoDistance(center, place.center) >= Math.PI / 2) continue
    const [x, y] = projection(place.center)!
    const gap = Math.hypot(point[0] - x, point[1] - y)
    if (gap < distance) {
      nearest = place
      distance = gap
    }
  }
  // A tap on a marker takes priority over the surrounding country, such as Italy.
  if (distance <= markerRadius) return nearest
  const country = world.features.find(f => visited.has(String(f.id)) && geoContains(f, location))
  return country ? visited.get(String(country.id)) : nearest
}

export function drawGlobe(ctx: CanvasRenderingContext2D, world: FeatureCollection, center: Center, space: boolean, selected?: Destination) {
  const projection = project(center)
  const path = geoPath(projection, ctx)
  const accent = space ? '#ffd23f' : '#1d3cff'
  const border = space ? '#132863' : '#75a9c4'
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, 400, 400)
  ctx.beginPath()
  path(grid)
  ctx.strokeStyle = space ? '#7298ff50' : '#3277ae55'
  ctx.lineWidth = 0.6
  ctx.stroke()

  ctx.beginPath()
  path(world)
  ctx.fillStyle = space ? '#4567c6' : '#fff6db'
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 0.65
  ctx.stroke()

  for (const country of world.features) {
    const place = visited.get(String(country.id))
    if (!place) continue
    ctx.beginPath()
    path(country)
    ctx.fillStyle = selected === place ? (space ? '#fffad9' : '#11217e') : accent
    ctx.fill()
    ctx.stroke()
  }

  function marker(x: number, y: number) {
    ctx.beginPath()
    ctx.arc(x, y, markerRadius, 0, Math.PI * 2)
    ctx.fillStyle = accent
    ctx.fill()
    ctx.strokeStyle = space ? '#44273b' : '#fff'
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Draw the selected marker last so nearby places cannot cover it.
  for (const place of travels) {
    if (place !== selected && geoDistance(center, place.center) < Math.PI / 2) {
      marker(...projection(place.center)!)
    }
  }
  if (selected && geoDistance(center, selected.center) < Math.PI / 2) {
    const [x, y] = projection(selected.center)!
    marker(x, y)
    ctx.beginPath()
    ctx.arc(x, y, 9, 0, Math.PI * 2)
    ctx.strokeStyle = space ? '#fff' : '#15120f'
    ctx.lineWidth = 2
    ctx.stroke()
  }
}
