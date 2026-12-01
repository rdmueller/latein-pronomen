<script setup lang="ts">
// The pointer card: a Latin sentence as word boxes, the pronoun framed (stem solid, ending dashed, as on the shelf of
// the declension app), an arrow from the pronoun to its reference word, below it the German sentence and the arrow in
// words. A button switches between variants of the sentence, so learners see the arrow follow the reference word. It
// checks nothing. Its logic is in Zeigerkarte.ts, the arrow's geometry in Pfeil.ts.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { bogen, fill, teile } from "./Pfeil.ts";
import type { Box } from "./Pfeil.ts";
import { naechste, ZONEN } from "./Zeigerkarte.ts";

interface Variante {
  woerter: string[];
  pronomen: number;
  stamm: number;
  ziel: number;
  deutsch: string;
  satz: string;
  schild?: string;
  /** Where the meant thing stands: near the speaker, near the one spoken to, far away (hic, iste, ille). */
  naehe?: "ich" | "du" | "fern";
}

interface Texte {
  /** The button that shows the next variant, e.g. "Anderes Pronomen ▶". */
  weiter: string;
  /** Beside the button, with {n} and {m}, e.g. "Satz {n} von {m}". */
  stand: string;
  /** The label before the German sentence, e.g. "Deutsch:". */
  deutsch: string;
  /** The three zones of the nearness strip, in the order ich, du, fern, e.g. "hier bei mir". Needed with naehe. */
  zonen?: string[];
}

const props = defineProps<{
  /** The versions of the sentence, the first shown first. */
  varianten: Variante[];
  texte: Texte;
}>();

const id = useId();
const index = ref(0);
const v = computed(() => props.varianten[index.value] ?? props.varianten[0]);
const stand = computed(() => fill(props.texte.stand, { n: index.value + 1, m: props.varianten.length }));

const rahmen = ref<HTMLElement | null>(null);
const schildEl = ref<HTMLElement | null>(null);
const woerter = new Map<number, HTMLElement>();
const pfad = ref("");

function merke(el: unknown, i: number): void {
  if (el instanceof HTMLElement) woerter.set(i, el);
  else woerter.delete(i);
}

function box(el: HTMLElement, frame: DOMRect): Box {
  const b = el.getBoundingClientRect();
  return { x: b.left - frame.left, y: b.top - frame.top, w: b.width, h: b.height };
}

function zeichne(): void {
  const frame = rahmen.value?.getBoundingClientRect();
  const variante = v.value;
  if (!frame || !variante) return;
  const von = woerter.get(variante.pronomen);
  const nach = variante.ziel === -1 ? schildEl.value : woerter.get(variante.ziel);
  pfad.value = von && nach ? bogen(box(von, frame), box(nach, frame)) : "";
}

let beobachter: { disconnect(): void } | undefined;
onMounted(() => {
  zeichne();
  const observer = new ResizeObserver(() => zeichne());
  if (rahmen.value) observer.observe(rahmen.value);
  beobachter = observer;
});
onBeforeUnmount(() => beobachter?.disconnect());
watch(index, async () => {
  await nextTick();
  zeichne();
});

function weiter(): void {
  index.value = naechste(index.value, props.varianten.length);
}
</script>

<template>
  <div v-if="v" class="zeigerkarte">
    <ol v-if="v.naehe && texte.zonen" class="zeigerkarte-zonen">
      <li
        v-for="(zone, z) in ZONEN"
        :key="zone"
        class="zeigerkarte-zone"
        :class="{ 'zeigerkarte-zone-aktiv': v.naehe === zone }"
        :aria-current="v.naehe === zone ? 'true' : undefined"
      >
        <span v-if="v.naehe === zone" aria-hidden="true">● </span>{{ texte.zonen[z] }}
      </li>
    </ol>
    <div ref="rahmen" class="zeigerkarte-rahmen">
      <svg class="zeigerkarte-pfeil" aria-hidden="true" focusable="false">
        <defs>
          <marker
            :id="`${id}-spitze`"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 z" class="zeigerkarte-spitze" />
          </marker>
        </defs>
        <path v-if="pfad" :d="pfad" class="zeigerkarte-linie" :marker-end="`url(#${id}-spitze)`" />
      </svg>
      <p v-if="v.schild" class="zeigerkarte-schildzeile">
        <span ref="schildEl" class="zeigerkarte-schild" :class="{ 'zeigerkarte-ziel': v.ziel === -1 }">{{
          v.schild
        }}</span>
      </p>
      <p class="zeigerkarte-satz" lang="la">
        <span
          v-for="(wort, i) in v.woerter"
          :key="`${index}-${i}`"
          :ref="(el) => merke(el, i)"
          class="zeigerkarte-wort"
          :class="{ 'zeigerkarte-pronomen': i === v.pronomen, 'zeigerkarte-ziel': i === v.ziel }"
        >
          <template v-if="i === v.pronomen">
            <span class="zeigerkarte-stamm">{{ teile(wort, v.stamm).stamm }}</span
            ><span v-if="teile(wort, v.stamm).endung" class="zeigerkarte-endung">{{
              teile(wort, v.stamm).endung
            }}</span>
          </template>
          <template v-else>{{ wort }}</template>
        </span>
      </p>
    </div>
    <p class="zeigerkarte-deutsch">
      <span class="zeigerkarte-label">{{ texte.deutsch }}</span> {{ v.deutsch }}
    </p>
    <p class="zeigerkarte-ansage" aria-live="polite">{{ v.satz }}</p>
    <div v-if="varianten.length > 1" class="zeigerkarte-knoepfe">
      <button type="button" class="zeigerkarte-knopf" @click="weiter">{{ texte.weiter }}</button>
      <span class="zeigerkarte-stand">{{ stand }}</span>
    </div>
  </div>
</template>

<style scoped>
.zeigerkarte {
  --zeiger: #1f5fbf;
  border: 1px solid var(--page-border);
  border-radius: 0.75rem;
  background: var(--page-surface);
  color: var(--page-text);
  padding: 0.75rem;
  max-width: 40rem;
}

@media (prefers-color-scheme: dark) {
  .zeigerkarte {
    --zeiger: #8fb8ff;
  }
}

.zeigerkarte-rahmen {
  position: relative;
}

/* the nearness strip: three zones from the speaker outwards, the meant one marked by colour, frame and dot */
.zeigerkarte-zonen {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0 0 0.75rem;
  padding: 0;
  border-bottom: 2px solid var(--page-border);
  list-style: none;
}

/* the zones are a ruler, not buttons: no frame, only the meant one filled, with a dot and bold text */
.zeigerkarte-zone {
  padding: 0.3rem 0.25rem;
  color: var(--page-muted);
  font-size: 0.85rem;
  text-align: center;
}

.zeigerkarte-zone-aktiv {
  border-bottom: 4px solid var(--zeiger);
  margin-bottom: -2px;
  color: var(--page-text);
  font-weight: 700;
}

.zeigerkarte-pfeil {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.zeigerkarte-linie {
  fill: none;
  stroke: var(--zeiger);
  stroke-width: 3;
}

.zeigerkarte-spitze {
  fill: var(--zeiger);
}

.zeigerkarte-schildzeile {
  margin: 0 0 0.5rem;
}

.zeigerkarte-schild {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 1rem;
  font-weight: 600;
}

.zeigerkarte-satz {
  display: flex;
  flex-wrap: wrap;
  gap: 2.25rem 0.5rem;
  margin: 0;
  padding-top: 2rem;
  font-size: 1.25rem;
}

.zeigerkarte-wort {
  display: inline-flex;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
}

.zeigerkarte-pronomen {
  padding: 0.15rem;
  gap: 2px;
  border: 0;
  background: transparent;
  color: var(--zeiger);
  font-weight: 700;
}

.zeigerkarte-stamm,
.zeigerkarte-endung {
  padding: 0.1rem 0.3rem;
  border-radius: 0.3rem;
  background: var(--page-background);
}

/* the stem: a fixed block, solid frame; the ending: exchangeable, dashed frame (as on the declension shelf) */
.zeigerkarte-stamm {
  border: 3px solid var(--zeiger);
}

.zeigerkarte-endung {
  border: 3px dashed var(--zeiger);
}

/* the reference word: double underline besides the colour of the arrow */
.zeigerkarte-ziel {
  border-color: var(--zeiger);
  box-shadow: inset 0 -4px 0 var(--zeiger);
}

.zeigerkarte-deutsch {
  margin: 0.75rem 0 0.25rem;
}

.zeigerkarte-label {
  color: var(--page-muted);
}

.zeigerkarte-ansage {
  margin: 0.25rem 0 0.5rem;
  font-weight: 600;
}

.zeigerkarte-knoepfe {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.zeigerkarte-knopf {
  min-height: 44px;
  padding: 0.4rem 1rem;
  border: 1px solid var(--page-border);
  border-radius: 1.5rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}

.zeigerkarte-stand {
  color: var(--page-muted);
}
</style>
