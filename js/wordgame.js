/* "Word rescue": a hangman-style word game. Six balloons hold up the hub's speech bubble and each wrong letter pops one.
   Everything stays on the student's device; nothing is saved to Firebase and it does not affect the leaderboard. */
import { esc } from "./logic.js";
import { WORDS } from "./words.js";

const KEY = "eslhub.wordgame";
const LIVES = 6;
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const BALLOONS = [
  [70, 62, "grammar"],
  [108, 36, "phrasal"],
  [142, 54, "vocabulary"],
  [178, 32, "reading"],
  [212, 56, "writing"],
  [248, 64, "functional"],
];
const MOUTHS = { happy: "M150 145q10 10 20 0", calm: "M152 148h16", worried: "M151 151q9-8 18 0" };

let game = null;
let memory = { solved: 0, streak: 0, bag: [] };

function load() {
  try {
    return { ...memory, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return memory;
  }
}
function save(data) {
  memory = data;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

/* Words come out of a shuffled bag, so none repeats until all of them have been played. */
function nextWord() {
  const data = load();
  let bag = (data.bag || []).filter((i) => i < WORDS.length);
  if (!bag.length) {
    bag = WORDS.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (game && WORDS[bag[bag.length - 1]][0] === game.word) bag.reverse();
  }
  const [word, hint, example] = WORDS[bag.pop()];
  save({ ...data, bag });
  game = { word, hint, example, guessed: new Set(), wrong: 0, hinted: false, over: "" };
}

function sceneSVG(mini = false) {
  const balloons = BALLOONS.map(
    ([x, y, c], k) => `<g class="wg-balloon" data-k="${k}" style="--c:var(--sk-${c});--k:${k}">
      <path class="wg-string" d="M${x} ${y + 21}Q${(x + 160) / 2} ${y + 62} 160 118"/>
      <g class="wg-skin"><ellipse cx="${x}" cy="${y}" rx="17" ry="21"/><path d="M${x - 4} ${y + 25}l4-5 4 5z"/><ellipse class="wg-shine" cx="${x - 6}" cy="${y - 8}" rx="3.5" ry="6"/></g>
      <path class="wg-pop" d="M${x - 24} ${y}h-9M${x + 24} ${y}h9M${x} ${y - 28}v-8M${x - 17} ${y - 19}l-6-6M${x + 17} ${y - 19}l6-6M${x - 17} ${y + 19}l-6 6M${x + 17} ${y + 19}l6 6"/>
    </g>`
  ).join("");
  return `<svg class="wg-scene" viewBox="${mini ? "40 6 240 176" : "0 0 320 220"}" aria-hidden="true">
    ${mini ? "" : '<path class="wg-hill back" d="M-90 200q75-36 160-6t170-12t170 10v30H-90z"/><path class="wg-hill" d="M-90 212q80-24 180-6t170-6t150 4v18H-90z"/>'}
    <g class="wg-rig"><g class="wg-bob">${balloons}
      <path class="wg-bubble" d="M139 118h42a13 13 0 0 1 13 13v23a13 13 0 0 1-13 13h-19l-13 11v-11h-10a13 13 0 0 1-13-13v-23a13 13 0 0 1 13-13z"/>
      <circle class="wg-eye" cx="149" cy="137" r="3.4"/><circle class="wg-eye" cx="171" cy="137" r="3.4"/>
      <path class="wg-mouth" d="${mini ? MOUTHS.happy : MOUTHS.calm}"/>
    </g></g>
  </svg>`;
}

export function wordCard(i) {
  const { solved, streak } = load();
  const line = game && !game.over && game.guessed.size ? "You have a word waiting." : solved ? `${solved} ${solved === 1 ? "word" : "words"} rescued${streak > 1 ? `, ${streak} in a row` : ""}.` : "Guess the word before the balloons run out.";
  return `<button type="button" class="wg-card rise" style="--i:${i}" data-act="wg-open" aria-haspopup="dialog">
    ${sceneSVG(true)}
    <span class="wg-card-title">Word rescue</span>
    <span class="wg-card-line">${esc(line)}</span>
    <span class="wg-card-go">Play a word</span>
  </button>`;
}

function modalHTML() {
  return `<div class="md wg">
    <div class="md-head"><h2 id="mdTitle" class="wg-title">Word rescue</h2><button class="x" data-act="close-modal" aria-label="Close">&times;</button></div>
    <div class="wg-sky">${sceneSVG()}</div>
    <div class="wg-word" style="--n:${game.word.length}">${[...game.word].map(() => "<span></span>").join("")}</div>
    <p class="wg-status" role="status"></p>
    <div class="wg-clue"></div>
    <div class="wg-keys">${ROWS.map((r) => `<div>${[...r].map((l) => `<button type="button" data-act="wg-key" data-l="${l}">${l}</button>`).join("")}</div>`).join("")}</div>
    <div class="wg-end" hidden><button type="button" class="btn" data-act="wg-new">New word</button><button type="button" class="btn ghost" data-act="close-modal">Done for now</button></div>
  </div>`;
}

/* Updates the open pop-up in place, so the balloons keep floating while you play. */
function paint(root) {
  const { word, guessed, wrong, over } = game;
  const box = root.querySelector(".wg");
  box.dataset.over = over;
  [...root.querySelectorAll(".wg-word span")].forEach((tile, i) => {
    const l = word[i];
    const found = guessed.has(l);
    tile.textContent = found || over ? l : "";
    tile.className = found ? "found" : over ? "missed" : "";
  });
  root.querySelector(".wg-word").setAttribute("aria-label", `${word.length} letter word: ${[...word].map((l) => (guessed.has(l) || over ? l : "blank")).join(", ")}`);
  root.querySelectorAll(".wg-balloon").forEach((b) => b.classList.toggle("popped", Number(b.dataset.k) < wrong));
  const rig = root.querySelector(".wg-rig");
  rig.style.transform = over === "won" ? "translateY(-8px)" : over === "lost" ? "translateY(34px)" : `translateY(${wrong * 4}px)`;
  root.querySelector(".wg-mouth").setAttribute("d", over === "won" ? MOUTHS.happy : wrong >= 3 ? MOUTHS.worried : MOUTHS.calm);
  root.querySelectorAll('[data-act="wg-key"]').forEach((k) => {
    const l = k.dataset.l;
    const used = guessed.has(l);
    k.disabled = used || !!over;
    k.className = used ? (word.includes(l) ? "hit" : "miss") : "";
  });
  const left = LIVES - wrong;
  const last = [...guessed].pop();
  root.querySelector(".wg-status").textContent =
    over === "won"
      ? "You rescued it!"
      : over === "lost"
        ? `Bubble landed safely. The word was “${word}”.`
        : !last
          ? `${word.length} letters. ${left} balloons.`
          : `${word.includes(last) ? "Yes!" : "Not that one."} ${left} ${left === 1 ? "balloon" : "balloons"} left.`;
  root.querySelector(".wg-clue").innerHTML = over
    ? `<p><b>${esc(word)}</b>: ${esc(game.hint)}</p><p class="wg-example">${esc(game.example)}</p>`
    : game.hinted
      ? `<p>${esc(game.hint)}</p>`
      : '<button type="button" class="link-btn" data-act="wg-hint">Show me a hint</button>';
  root.querySelector(".wg-keys").hidden = !!over;
  root.querySelector(".wg-end").hidden = !over;
}

function show($modal) {
  $modal.innerHTML = modalHTML();
  if (!$modal.open) $modal.showModal();
  paint($modal);
}

function guess(l, $modal, onChange) {
  if (!game || game.over || game.guessed.has(l)) return;
  game.guessed.add(l);
  if (!game.word.includes(l)) game.wrong += 1;
  const won = [...game.word].every((c) => game.guessed.has(c));
  if (won || game.wrong >= LIVES) {
    game.over = won ? "won" : "lost";
    const data = load();
    save({ ...data, solved: data.solved + (won ? 1 : 0), streak: won ? data.streak + 1 : 0 });
  }
  paint($modal);
  if (game.over) $modal.querySelector('[data-act="wg-new"]').focus();
  onChange();
}

/* Handles the wg- buttons. onChange refreshes the preview card on the dashboard. */
export function wordAction(act, el, $modal, onChange) {
  if (act === "wg-open") {
    if (!game || game.over) nextWord();
    show($modal);
  } else if (act === "wg-new") {
    nextWord();
    show($modal);
  } else if (act === "wg-hint" && game) {
    game.hinted = true;
    paint($modal);
  } else if (act === "wg-key") guess(el.dataset.l, $modal, onChange);
}

/* Typing on a real keyboard works too while the game is open. */
export function wordKeydown(e, $modal, onChange) {
  if (!$modal.open || !$modal.querySelector(".wg") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!/^[a-z]$/i.test(e.key)) return;
  e.preventDefault();
  guess(e.key.toLowerCase(), $modal, onChange);
}
