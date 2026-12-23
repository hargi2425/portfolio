<script setup lang="ts">
import type { Project } from '~/data/profile'

defineProps<{ project: Project }>()

const bars = [38, 54, 46, 70, 62, 84, 76]
const deals = [
  { name: 'Website redesign', stage: 'Proposal', pct: 60 },
  { name: 'Mobile app', stage: 'Won', pct: 100 },
  { name: 'Annual support', stage: 'New', pct: 25 },
]
const stock = [
  { item: 'Ceiling fan', place: 'Main warehouse', qty: 420, pct: 84 },
  { item: 'LED panel', place: 'North distributor', qty: 265, pct: 53 },
  { item: 'Switch board', place: 'City store', qty: 38, pct: 16 },
]
</script>

<template>
  <figure class="visual" :class="project.visual">
    <div v-if="project.visual === 'saas'" class="window saas-ui" aria-hidden="true">
      <div class="side"><b /><i class="on" /><i /><i /><i /><i /></div>
      <div class="main">
        <p class="ui-title">Sales this week</p>
        <div class="chart"><span v-for="(b, i) in bars" :key="i" :class="{ hot: i === 5 }" :style="{ height: b + '%' }" /></div>
        <div v-for="d in deals" :key="d.name" class="row">
          <span>{{ d.name }}</span><em>{{ d.stage }}</em>
          <span class="meter"><span :style="{ width: d.pct + '%' }" /></span>
        </div>
      </div>
    </div>

    <div v-else-if="project.visual === 'chat'" class="phone" aria-hidden="true">
      <div class="phone-top"><b>Goa in January</b><span>6 travellers</span></div>
      <div class="msgs">
        <p><b>Meera</b>Train or bus on the 14th?</p>
        <p class="me">Train. We reach before lunch.</p>
        <p><b>Kabir</b>Booked 3 seats, who else is in?</p>
        <p class="me">Me and Riya</p>
        <p class="typing"><i /><i /><i /></p>
      </div>
      <div class="send"><span>Message</span><i /></div>
    </div>

    <div v-else-if="project.visual === 'hotel'" class="window hotel-ui" aria-hidden="true">
      <svg viewBox="0 0 480 210" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb27a" /><stop offset="1" stop-color="#ffe1bd" /></linearGradient></defs>
        <rect width="480" height="210" fill="#e9dccb" />
        <rect x="52" y="18" width="196" height="112" rx="4" fill="url(#dusk)" />
        <circle cx="176" cy="82" r="20" fill="#ff7a1a" />
        <path d="M52 94h196v36H52z" fill="#3f97c6" /><path d="M162 100h28v3h-28zM156 108h40v3h-40z" fill="#ffc796" />
        <path d="M52 18h196v112H52zM150 18v112" fill="none" stroke="#fff" stroke-width="7" />
        <path d="M34 10h30c4 42-2 84-12 126H34zM266 10h-30c-4 42 2 84 12 126h18z" fill="#f9f3ea" />
        <rect x="286" y="78" width="176" height="84" rx="8" fill="#a5673f" />
        <path d="M270 150q0-18 18-18h192v78H270z" fill="#fff" /><rect x="304" y="112" width="68" height="32" rx="12" fill="#fff" /><rect x="384" y="112" width="68" height="32" rx="12" fill="#f3ede4" />
        <path d="M262 168q110-16 218 0v42H262z" fill="#1b608f" /><path d="M0 182h262v28H0z" fill="#cdb698" />
      </svg>
      <div class="room">
        <p class="ui-title">Double room, sea view</p>
        <p class="note"><s>Zimmer mit Meerblick, Frühstück inklusive</s><span>Room with a sea view, breakfast included</span></p>
        <div class="stay"><span>14 to 17 January</span><span class="fake-btn">Reserve</span></div>
      </div>
    </div>

    <div v-else-if="project.visual === 'stock'" class="window stock-ui" aria-hidden="true">
      <p class="ui-title">Stock balance</p>
      <div v-for="r in stock" :key="r.item" class="srow">
        <span>{{ r.item }}<em>{{ r.place }}</em></span>
        <span class="meter"><span :class="{ low: r.pct < 30 }" :style="{ width: r.pct + '%' }" /></span>
        <b>{{ r.qty }}</b>
      </div>
      <p class="ledger"><span>Delivered to store</span><b>-24</b></p>
      <p class="ledger"><span>Received at warehouse</span><b class="in">+120</b></p>
    </div>

    <figcaption>Illustration, not the real screens</figcaption>
  </figure>
</template>

<style scoped>
.visual { position: relative; display: grid; place-items: center; height: 100%; min-height: 380px; padding: 32px clamp(16px, 3vw, 36px) 50px; overflow: hidden; background: radial-gradient(90% 90% at 50% 0%, #1c4a6b, #10202e 75%); font-size: 15px; line-height: 1.4; }
.chat { background: radial-gradient(90% 90% at 50% 0%, #6b3d1f, #1f1712 78%); }
.hotel { background: radial-gradient(90% 90% at 50% 0%, #2c4258, #121a23 78%); }
.stock { background: radial-gradient(90% 90% at 50% 0%, #1c4a6b, #10202e 75%); }
figcaption { position: absolute; inset: auto 20px 14px; font-size: 0.87rem; text-align: center; color: #a9bccd; }
.chat figcaption { color: #dcc0aa; }

.window { width: 100%; max-width: 520px; border-radius: 12px; overflow: hidden; background: var(--panel); color: var(--ink); box-shadow: var(--shadow); }
.ui-title { font-weight: 700; font-size: 1.05rem; }

.saas-ui { display: grid; grid-template-columns: 56px minmax(0, 1fr); }
.side { display: grid; align-content: start; justify-items: center; gap: 16px; padding: 18px 0; background: #0c1118; }
.side b { width: 26px; height: 26px; border-radius: 8px; background: var(--warm); }
.side i { width: 20px; height: 20px; border-radius: 6px; background: #35506e; }
.side .on { background: #fff; }
.main { padding: 18px 20px 14px; }
.chart { display: flex; align-items: flex-end; gap: 8px; height: 128px; margin: 12px 0 8px; border-bottom: 1px solid var(--line); }
.chart span { flex: 1; border-radius: 5px 5px 0 0; background: #2f6a90; }
.chart .hot { background: var(--warm); }
.row { display: grid; grid-template-columns: minmax(0, 1fr) 70px 80px; gap: 10px; align-items: center; padding: 9px 0; border-bottom: 1px solid var(--line); }
.row:last-child { border: 0; }
.row em { font-style: normal; color: var(--muted); }
.meter { height: 7px; border-radius: 4px; background: var(--panel-2); overflow: hidden; }
.meter span { display: block; height: 100%; background: var(--accent); }

.phone { width: 268px; padding: 18px 14px 14px; border: 7px solid #05070a; border-radius: 36px; background: var(--panel); color: var(--ink); box-shadow: var(--shadow); }
.phone-top { padding: 0 4px 10px; border-bottom: 1px solid var(--line); }
.phone-top b, .phone-top span { display: block; }
.phone-top span { color: var(--muted); font-size: 0.87rem; }
.msgs { display: grid; gap: 8px; padding: 12px 0; }
.msgs p { justify-self: start; max-width: 84%; padding: 8px 12px; border-radius: 14px 14px 14px 4px; background: var(--panel-2); }
.msgs b { display: block; font-size: 0.87rem; color: var(--accent); }
.msgs .me { justify-self: end; border-radius: 14px 14px 4px 14px; background: #1b608f; color: #fff; }
.typing { display: flex; gap: 4px; }
.typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); }
.send { display: flex; justify-content: space-between; align-items: center; padding: 6px 6px 6px 14px; border: 1px solid var(--line); border-radius: 20px; color: var(--muted); }
.send i { width: 28px; height: 28px; border-radius: 50%; background: var(--warm); }

.stock-ui { padding: 18px 20px; }
.srow { display: grid; grid-template-columns: minmax(0, 1fr) 90px 40px; gap: 14px; align-items: center; padding: 11px 0; border-bottom: 1px solid var(--line); }
.srow em { display: block; font-style: normal; font-size: 0.87rem; color: var(--muted); }
.srow b { text-align: right; font-variant-numeric: tabular-nums; }
.meter .low { background: var(--warm); }
.ledger { display: flex; justify-content: space-between; padding-top: 10px; color: var(--muted); font-variant-numeric: tabular-nums; }
.ledger b { color: var(--warm); }
.ledger .in { color: var(--accent); }

.hotel-ui svg { display: block; width: 100%; height: 200px; }
.room { padding: 16px 20px 20px; }
.note { margin: 8px 0 14px; }
.note s { display: block; color: var(--muted); }
.stay { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
.fake-btn { padding: 8px 18px; border-radius: 8px; background: var(--warm); color: #2b1405; font-weight: 650; }

@media (max-width: 620px) {
  .row { grid-template-columns: minmax(0, 1fr) 62px; }
  .meter { display: none; }
}
</style>
