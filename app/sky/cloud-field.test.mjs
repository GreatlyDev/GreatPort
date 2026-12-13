import assert from "node:assert/strict"
import { test } from "node:test"
import { advance, createField } from "./cloud-field.ts"

const radius = 180
const field = () => createField(1440, 820, radius).clouds
const distance = (cloud, mouse) =>
  Math.hypot(cloud.x + cloud.dx - mouse.x, cloud.y + cloud.dy - mouse.y)

test("a stationary pointer clears even an exact center and the top edge", () => {
  const clouds = field()
  const { x, y } = clouds[0]
  const pointer = { x, y }
  for (let i = 0; i < 120; i++) advance(clouds, pointer, 1 / 120)
  for (const cloud of clouds) assert.ok(distance(cloud, pointer) >= radius * .72)
  assert.equal(clouds.at(-1).dx, 0)
  assert.equal(clouds.at(-1).dy, 0)
})

test("clouds ease outward and carry the neighboring bank with them", () => {
  const clouds = field()
  const center = clouds.find(c => c.x > 500 && c.y > 350)
  const pointer = { x: center.x, y: center.y }
  const neighbor = clouds.find(c => c.y === center.y && c.x > center.x + radius)
  advance(clouds, pointer, 1 / 120)
  const first = distance(center, pointer)
  assert.ok(first > 0 && first < radius * .08, "first frame should ease into the push")
  for (let i = 0; i < 7; i++) advance(clouds, pointer, 1 / 120)
  const midway = distance(center, pointer)
  assert.ok(midway > first && midway < radius * .65, "the outward travel should be visible")
  for (let i = 0; i < 90; i++) advance(clouds, pointer, 1 / 120)
  assert.ok(distance(center, pointer) > midway)
  assert.ok(neighbor.dx > 5, "clouds outside the clearing should move outward too")
})

test("a quick sweep leaves a clear path, then returns gradually to rest", () => {
  const clouds = field()
  for (let x = 128; x <= 1280; x += 32) {
    advance(clouds, { x, y: 410 }, 1 / 360, 32)
  }
  for (const x of [480, 720, 960]) {
    const nearest = Math.min(...clouds.map(c => distance(c, { x, y: 410 })))
    assert.ok(nearest > radius * .46, "clouds should part between pointer events")
  }
  const displacement = () => Math.max(...clouds.map(c => Math.hypot(c.dx, c.dy)))
  const peak = displacement()
  for (let i = 0; i < 30; i++) advance(clouds, null, 1 / 120)
  assert.ok(displacement() > 0 && displacement() < peak)
  for (let i = 0; i < 360; i++) advance(clouds, null, 1 / 120)
  assert.equal(displacement(), 0)
  assert.equal(advance(clouds, null, 1 / 120), false)
})
