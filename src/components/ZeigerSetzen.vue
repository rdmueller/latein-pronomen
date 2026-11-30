<script setup lang="ts">
// Set the pointer: a Latin sentence as word buttons with one pronoun framed; the learner taps the word it points to.
// It is the input of the task: it emits the index of the tapped word with answer, and the explainer draws "Prüfen",
// checks it, gives the feedback and the task number. No arrow before "Prüfen"; once checked, the arrow points to the
// tapped word. Its logic is in ZeigerSetzen.ts, the arrow's geometry in Pfeil.ts.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { bogen, fill, teile } from "./Pfeil.ts";
import type { Box } from "./Pfeil.ts";
import { check, generate, wortVon } from "./ZeigerSetzen.ts";

const props = defineProps<{
  /** The sentences of the block, one per task number in turn. */
  tasks: {
    woerter: string[];
    pronomen: number;
    stamm: number;
    ziel: number;
    schild?: string;
    falsch?: { index: number; message: string }[];
    regel: string;
    deutsch: string;
  }[];
  texte: { frage: string; tastatur: string; gewaehlt: string; keine: string; ohne: string };
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer given now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<number | undefined>(undefined);
// the positions a learner can tap, in reading order: the name tag first, then the words without the pronoun
const stellen = computed(() => {
  const woerter = task.value.woerter.map((_, i) => i).filter((i) => i !== task.value.pronomen);
  return task.value.schild ? [-1, ...woerter] : woerter;
});
const fokus = ref(0);

const status = computed(() =>
  gewaehlt.value === undefined
    ? props.texte.keine
    : fill(props.texte.gewaehlt, { wort: wortVon(task.value, gewaehlt.value) }),
);

function waehle(index: number): void {
  gewaehlt.value = index;
  fokus.value = Math.max(0, stellen.value.indexOf(index));
  emit("answer", index);
}

const rahmen = ref<HTMLElement | null>(null);
const knoepfe = new Map<number, HTMLElement>();
const pronomenEl = ref<HTMLElement | null>(null);
const pfad = ref("");

function merke(el: unknown, i: number): void {
  if (el instanceof HTMLElement) knoepfe.set(i, el);
  else knoepfe.delete(i);
}

function merkePronomen(el: unknown): void {
  pronomenEl.value = el instanceof HTMLElement ? el : null;
}

function taste(event: KeyboardEvent, position: number): void {
  const n = stellen.value.length;
  let ziel = position;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") ziel = (position + 1) % n;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") ziel = (position - 1 + n) % n;
  else if (event.key === "Home") ziel = 0;
  else if (event.key === "End") ziel = n - 1;
  else return;
  event.preventDefault();
  fokus.value = ziel;
  const index = stellen.value[ziel];
  if (index !== undefined) knoepfe.get(index)?.focus();
}

function box(el: HTMLElement, frame: DOMRect): Box {
  const b = el.getBoundingClientRect();
  return { x: b.left - frame.left, y: b.top - frame.top, w: b.width, h: b.height };
}

function zeichne(): void {
  const frame = rahmen.value?.getBoundingClientRect();
  const nach = gewaehlt.value === undefined ? undefined : knoepfe.get(gewaehlt.value);
  pfad.value =
    props.checked && frame && pronomenEl.value && nach ? bogen(box(pronomenEl.value, frame), box(nach, frame)) : "";
}

const richtig = computed(() => gewaehlt.value !== undefined && check(task.value, gewaehlt.value));

let beobachter: { disconnect(): void } | undefined;
onMounted(() => {
  const observer = new ResizeObserver(() => zeichne());
  if (rahmen.value) observer.observe(rahmen.value);
  beobachter = observer;
});
onBeforeUnmount(() => beobachter?.disconnect());
watch(
  () => [props.checked, gewaehlt.value],
  async () => {
    await nextTick();
    zeichne();
  },
);
</script>

<template>
  <div class="zeiger-setzen">
    <p>{{ fill(texte.frage, { pronomen: task.woerter[task.pronomen] ?? "" }) }}</p>
    <div ref="rahmen" class="zeiger-setzen-rahmen" :class="{ 'zeiger-setzen-checked': checked }">
      <svg class="zeiger-setzen-pfeil" aria-hidden="true" focusable="false">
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
            <path d="M0,0 L10,5 L0,10 z" :class="richtig ? 'zeiger-setzen-gut' : 'zeiger-setzen-schlecht'" />
          </marker>
        </defs>
        <path
          v-if="pfad"
          :d="pfad"
          class="zeiger-setzen-linie"
          :class="richtig ? 'zeiger-setzen-gut' : 'zeiger-setzen-schlecht'"
          :marker-end="`url(#${id}-spitze)`"
        />
      </svg>
      <p v-if="task.schild" class="zeiger-setzen-schildzeile">
        <button
          :ref="(el) => merke(el, -1)"
          type="button"
          class="zeiger-setzen-wort zeiger-setzen-schild"
          :aria-pressed="gewaehlt === -1"
          :tabindex="stellen[fokus] === -1 ? 0 : -1"
          @click="waehle(-1)"
          @keydown="taste($event, stellen.indexOf(-1))"
        >
          <span v-if="gewaehlt === -1" aria-hidden="true">● </span>{{ task.schild }}
        </button>
      </p>
      <p class="zeiger-setzen-satz" lang="la">
        <template v-for="(wort, i) in task.woerter" :key="`${seed}-${i}`">
          <span v-if="i === task.pronomen" :ref="merkePronomen" class="zeiger-setzen-pronomen">
            <span class="zeiger-setzen-stamm">{{ teile(wort, task.stamm).stamm }}</span
            ><span v-if="teile(wort, task.stamm).endung" class="zeiger-setzen-endung">{{
              teile(wort, task.stamm).endung
            }}</span>
          </span>
          <button
            v-else
            :ref="(el) => merke(el, i)"
            type="button"
            class="zeiger-setzen-wort"
            :aria-pressed="gewaehlt === i"
            :tabindex="stellen[fokus] === i ? 0 : -1"
            @click="waehle(i)"
            @keydown="taste($event, stellen.indexOf(i))"
          >
            <span v-if="gewaehlt === i" aria-hidden="true">● </span>{{ wort }}
          </button>
        </template>
      </p>
    </div>
    <p class="zeiger-setzen-status" aria-live="polite">{{ status }}</p>
    <p class="zeiger-setzen-tastatur">{{ texte.tastatur }}</p>
  </div>
</template>

<style scoped>
.zeiger-setzen {
  --zeiger: #1f5fbf;
}

@media (prefers-color-scheme: dark) {
  .zeiger-setzen {
    --zeiger: #8fb8ff;
  }
}

.zeiger-setzen-rahmen {
  position: relative;
}

.zeiger-setzen-pfeil {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.zeiger-setzen-linie {
  fill: none;
  stroke-width: 3;
}

path.zeiger-setzen-gut {
  stroke: var(--page-right);
}

path.zeiger-setzen-schlecht {
  stroke: var(--page-wrong);
}

marker path.zeiger-setzen-gut {
  fill: var(--page-right);
  stroke: none;
}

marker path.zeiger-setzen-schlecht {
  fill: var(--page-wrong);
  stroke: none;
}

.zeiger-setzen-schildzeile {
  margin: 0 0 0.5rem;
}

.zeiger-setzen-satz {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2.25rem 0.5rem;
  margin: 0;
  padding-top: 2rem;
  font-size: 1.2rem;
}

.zeiger-setzen-wort {
  min-height: 44px;
  padding: 0.25rem 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.zeiger-setzen-schild {
  border-radius: 1.5rem;
  font-weight: 600;
}

.zeiger-setzen-wort[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}

.zeiger-setzen-pronomen {
  display: inline-flex;
  gap: 2px;
  color: var(--zeiger);
  font-weight: 700;
}

.zeiger-setzen-stamm,
.zeiger-setzen-endung {
  padding: 0.1rem 0.3rem;
  border-radius: 0.3rem;
  background: var(--page-background);
}

.zeiger-setzen-stamm {
  border: 3px solid var(--zeiger);
}

.zeiger-setzen-endung {
  border: 3px dashed var(--zeiger);
}

.zeiger-setzen-tastatur {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
  font-size: 0.875rem;
}

.zeiger-setzen-status {
  margin: 0.5rem 0 0;
  color: var(--page-muted);
}
</style>
