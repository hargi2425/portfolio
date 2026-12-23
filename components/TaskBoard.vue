<script setup lang="ts">
import { profile } from '~/data/profile'

interface Card { id: number, text: string, tag: string, col: number, href?: string, link?: string, download?: boolean }

const columns = ['To do', 'Doing', 'Done']
const cards = ref<Card[]>([
  { id: 1, text: 'Try the AI form builder', tag: 'Live demo', col: 0, href: 'https://ai-form-builder-gray.vercel.app', link: 'Open it' },
  { id: 2, text: 'Read the resume', tag: 'PDF', col: 0, href: profile.resumeFile, link: 'Download', download: true },
  { id: 3, text: 'Email Hargi', tag: 'Next step', col: 0, href: `mailto:${profile.email}`, link: 'Write' },
  { id: 4, text: 'Look around this portfolio', tag: 'In progress', col: 1 },
  { id: 5, text: 'Build this board', tag: 'Vue 3', col: 2 },
  { id: 6, text: 'Make it work by touch and keyboard', tag: 'Accessibility', col: 2 },
])

const status = ref('')
const root = ref<HTMLElement>()
const drag = ref<{ id: number, dx: number, dy: number, over: number, moved: boolean } | null>(null)
let startX = 0
let startY = 0

function move(card: Card, col: number) {
  if (col < 0 || col > 2 || col === card.col) return
  card.col = col
  // The newest card goes to the end of its column
  cards.value = [...cards.value.filter(c => c.id !== card.id), card]
  status.value = `${card.text} moved to ${columns[col]}`
}

function columnAt(x: number, y: number) {
  const cols = [...(root.value?.querySelectorAll('[data-col]') ?? [])]
  return cols.findIndex((el) => {
    const r = el.getBoundingClientRect()
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
  })
}

function down(e: PointerEvent, card: Card) {
  const el = e.target as HTMLElement
  if (e.button !== 0 || el.closest('a')) return
  // On touch only the handle drags, so the page still scrolls over the cards
  if (e.pointerType !== 'mouse' && !el.closest('.grip')) return
  startX = e.clientX
  startY = e.clientY
  drag.value = { id: card.id, dx: 0, dy: 0, over: card.col, moved: false }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', stop)
}
function onMove(e: PointerEvent) {
  const d = drag.value
  if (!d) return
  d.dx = e.clientX - startX
  d.dy = e.clientY - startY
  if (Math.hypot(d.dx, d.dy) > 5) d.moved = true
  d.over = columnAt(e.clientX, e.clientY)
}
let justDragged = false
function onUp() {
  const d = drag.value
  const card = cards.value.find(c => c.id === d?.id)
  if (d?.moved) {
    justDragged = true
    setTimeout(() => { justDragged = false })
    if (card) move(card, d.over)
  }
  stop()
}
function stop() {
  drag.value = null
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', stop)
}
onBeforeUnmount(stop)

async function next(card: Card, col = (card.col + 1) % 3) {
  if (justDragged) return
  move(card, col)
  await nextTick()
  root.value?.querySelector<HTMLElement>(`[data-grip="${card.id}"]`)?.focus()
}
</script>

<template>
  <section ref="root" class="task-board" aria-label="Interactive task board">
    <div class="top">
      <p class="title">Getting to know Hargi</p>
      <p class="hint">Drag a card, it works</p>
    </div>

    <div class="cols">
      <div v-for="(name, i) in columns" :key="name" class="col" :class="{ over: drag?.moved && drag.over === i }" :data-col="i">
        <p class="col-name">{{ name }} <span>{{ cards.filter(c => c.col === i).length }}</span></p>
        <ul>
          <li
            v-for="c in cards.filter(c => c.col === i)"
            :key="c.id"
            class="card"
            :class="{ dragging: drag?.id === c.id && drag.moved, done: c.col === 2 }"
            :style="drag?.id === c.id ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.moved ? 2 : 0}deg)` } : undefined"
            @pointerdown="down($event, c)"
          >
            <span class="text">{{ c.text }}</span>
            <button
              type="button"
              class="grip"
              :data-grip="c.id"
              :aria-label="`Move ${c.text}. Now in ${columns[c.col]}`"
              @click="next(c)"
              @keydown.right.prevent="next(c, c.col + 1)"
              @keydown.left.prevent="next(c, c.col - 1)"
            >
              <svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><g fill="currentColor"><circle cx="2" cy="2" r="1.5" /><circle cx="8" cy="2" r="1.5" /><circle cx="2" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" /><circle cx="2" cy="14" r="1.5" /><circle cx="8" cy="14" r="1.5" /></g></svg>
            </button>
            <span class="foot">
              <span class="tag">{{ c.tag }}</span>
              <a
                v-if="c.href"
                :href="c.href"
                :download="c.download || undefined"
                :target="c.href.startsWith('http') ? '_blank' : undefined"
                rel="noopener"
                draggable="false"
                @click="move(c, 2)"
              >{{ c.link }}</a>
            </span>
          </li>
        </ul>
      </div>
    </div>
    <p class="sr-only" role="status">{{ status }}</p>
  </section>
</template>

<style scoped>
.task-board { padding: 16px; border: 1px solid var(--line-strong); border-radius: 18px; background: var(--panel); box-shadow: var(--shadow); }
.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 16px; padding: 2px 6px 14px; }
.title { font-weight: 700; font-size: 1.1rem; }
.hint { font-size: 0.92rem; color: var(--muted); }
.cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.col { min-height: 356px; padding: 10px; border-radius: 12px; background: #0c1016; outline: 2px solid transparent; transition: outline-color 0.12s; }
.col.over { outline-color: var(--accent); }
.col-name { display: flex; justify-content: space-between; padding: 0 4px 10px; font-size: 0.95rem; font-weight: 650; }
.col-name span { color: var(--muted); font-weight: 500; }
ul { display: grid; gap: 8px; }
.card {
  position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px 4px; padding: 12px;
  border: 1px solid var(--line); border-radius: 10px; background: var(--panel-2); transition: border-color 0.2s;
  font-size: 0.97rem; line-height: 1.35; cursor: grab; user-select: none;
}
.card.dragging { z-index: 5; cursor: grabbing; pointer-events: none; box-shadow: var(--shadow); }
.card:hover { border-color: var(--line-strong); }
.text { font-weight: 550; }
.done .text { color: var(--muted); }
.grip {
  display: grid; place-items: center; width: 32px; height: 32px; margin: -6px -8px 0 0; padding: 0;
  border: 0; border-radius: 8px; background: none; color: var(--muted); cursor: grab; touch-action: none;
}
.grip:hover { background: var(--line); color: var(--ink); }
.foot { grid-column: 1 / -1; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 8px; font-size: 0.88rem; }
.tag { color: var(--muted); }
.done .tag::before { content: ''; display: inline-block; width: 9px; height: 5px; margin: 0 7px 3px 1px; border: solid var(--accent); border-width: 0 0 2px 2px; transform: rotate(-45deg); }
a { margin: -6px 0; padding: 6px 0; font-weight: 650; }

@media (max-width: 620px) {
  .task-board { padding: 16px; border: 1px solid var(--line-strong); border-radius: 18px; background: var(--panel); box-shadow: var(--shadow); }
  .cols { grid-template-columns: minmax(0, 1fr); }
  .col { min-height: 84px; }
  .grip { width: 44px; height: 44px; margin: -10px -10px -8px 0; }
  .card { gap: 2px 4px; }
}
</style>
