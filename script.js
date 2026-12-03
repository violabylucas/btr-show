const categories = {
  artist: "Artist inspiration",
  replicas: "Replicas and reinterpretations",
  modern: "Modern history",
  political: "Political commentary",
  merchandise: "Merchandise",
  advertisement: "Advertisement"
};

// [switch number, title, primary category, optional secondary category]
const caseStudies = [
  [ 1, "Walthamstow Tapestry", "artist"],
  [ 2, "David Hockney — A Year in Normandie", "artist"],
  [ 3, "The Keiskamma Tapestry", "artist"],
  [ 4, "A Stitch in Time", "artist"],
  [ 5, "Coruscant Tapestry", "artist"],
  [ 6, "Overlord Embroidery", "artist"],

  [ 7, "1066: A Medieval Mosaic", "replicas"],
  [ 8, "Alderney Bayeux Tapestry", "replicas"],
  [ 9, "Britain’s Bayeux Tapestry", "replicas"],
  [10, "The Great Tapestry of Scotland", "replicas"],

  [11, "The AI Tapestry", "modern", "replicas"],
  [12, "The Trollers v the Scrollers", "modern", "political"],

  [13, "The Franco-British Loan", "political"],
  [14, "Modern Bayeux Tapestry — Iraq War", "political"],
  [15, "The Birmingham Tapestry", "political"],
  [16, "Bye-EU Tapestry", "political"],
  [17, "The Black Gold Tapestry", "political"],
  [18, "Farage Tie", "political", "merchandise"],

  [19, "Liberty", "merchandise"],

  [20, "Ta-Pastry", "advertisement"],
  [21, "Specsavers", "advertisement"],
  [22, "Mastercard’s Payeux Tapestry", "advertisement"],
  [23, "Game of Thrones Tapestry", "advertisement"]
];

const fragments = [
  {
    name: "Bayeux Tapestry / Recontextualised",
    noteTitle: "start here.txt",
    text: "22 files. Press any numbered switch to open one.",
    ink: "#984d42",
    paper: "#e5d7b3",
    seed: 2
  },
  {
    name: "Modern history / a different ending",
    noteTitle: "working note.txt",
    text: "What changes when the next scene is stitched by someone else?",
    ink: "#47675b",
    paper: "#dadfca",
    seed: 5
  },
  {
    name: "Political commentary / a borrowed voice",
    noteTitle: "working note.txt",
    text: "Who gets to speak when an old image is made to tell a new story?",
    ink: "#4f6481",
    paper: "#d8dfe3",
    seed: 8
  }
];

const $ = (selector) => document.querySelector(selector);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function place(element, x, y) {
  element.style.left = `${x}%`;
  element.style.top = `${y}%`;
}

// Desktop positions in percentages: [left, top].
// Array order matches the printed switch numbers, 01–23.
const switchPositions = [
  [ 9, 56], // 01 — left, below the centre
  [ 8, 39], // 02
  [ 6, 25], // 03
  [17, 24], // 04 — inset from 03
  [14,  8], // 05
  [29, 13], // 06 — dips below the top row
  [39,  6], // 07
  [53,  9], // 08
  [66,  5], // 09
  [78,  6], // 10
  [83, 21], // 11 — inset from 12
  [94, 19], // 12
  [94, 33], // 13
  [92, 48], // 14
  [87, 62], // 15 — inset on the lower right
  [93, 76], // 16
  [82, 81], // 17
  [79, 91], // 18
  [68, 91], // 19
  [51, 90], // 20
  [41, 83], // 21 — raised relative to the bottom row
  [28, 81], // 22
  [12, 82]  // 23 — lower left
];

function buildFolders() {
  const folders = $("#folders");
  folders.replaceChildren();

  for (const [id, title, primary, secondary] of caseStudies) {
    const [x, y] = switchPositions[id - 1];
    const fileNumber = String(id).padStart(2, "0");

    const folder = document.createElement("span");
    folder.className = "folder";
    folder.dataset.switch = fileNumber;
    folder.dataset.category = primary;

    if (secondary) {
      folder.dataset.secondaryCategory = secondary;
    }

    const categoryText = secondary
      ? `${categories[primary]}; also ${categories[secondary]}`
      : categories[primary];

    folder.title = `${fileNumber} — ${title} (${categoryText})`;

    const icon = document.createElement("span");
    icon.className = "folder-icon";
    icon.setAttribute("aria-hidden", "true");

    folder.append(icon, fileNumber);
    place(folder, x, y);
    folders.append(folder);
  }
}

function picoIdToCaseId(picoId) {
  if (!Number.isInteger(picoId)) return null;

  if (picoId >= 1 && picoId <= 13) return picoId;
  if (picoId >= 15 && picoId <= 24) return picoId - 1;

  return null; // Skip the faulty input and any unexpected IDs.
}

function handlePicoLine(line) {
  const match = /^CASE:(\d+)$/.exec(line.trim());
  if (!match) return;

  const caseId = picoIdToCaseId(Number(match[1]));
  if (caseId === null) return;

  const study = caseStudies.find(([id]) => id === caseId);
  const number = String(caseId).padStart(2, "0");
  const folder = document.querySelector(`.folder[data-switch="${number}"]`);

  if (!study || !folder) return;

  document.querySelectorAll(".folder.is-selected").forEach((item) => {
    item.classList.remove("is-selected");
  });
  folder.classList.add("is-selected");

  const title = study[1];
  console.log(`Pico ${match[1]} → folder ${number}: ${title}`);

  window.dispatchEvent(new CustomEvent("bayeux:case-selected", {
    detail: { caseId, title }
  }));
}

function setTitleBar(bar, title) {
  bar.innerHTML = '<span class="dot" aria-hidden="true"></span>'.repeat(3);

  const filename = document.createElement("span");
  filename.className = "filename";
  filename.textContent = title;
  bar.append(filename);
}

const categoryQuestions = {
  artist: "What would the Tapestry look like in the hands of another artist?",
  replicas: "What would the Tapestry look like if it were remade?",
  modern: "What would the Tapestry look like if it told a story from modern history?",
  political: "What would the Tapestry look like as political commentary?",
  merchandise: "What would the Tapestry look like as merchandise?",
  advertisement: "What would the Tapestry look like in an advertisement?"
};

let collageStopped = false;
let stopCollage = () => Promise.resolve();
let introRun = 0;
let introWindow = null;

async function showCaseIntro({ caseId }) {
  const study = caseStudies.find(([id]) => id === caseId);
  if (!study) return;

  const [, title, category] = study;
  const question = categoryQuestions[category];
  if (!question) return;

  // A new press replaces the previous intro, rather than queueing behind it.
  const run = ++introRun;
  introWindow?.remove();
  introWindow = null;

  await stopCollage();
  if (run !== introRun) return;

  const panel = document.createElement("div");
  panel.className = "window collage-window case-intro-window";

  const bar = document.createElement("div");
  bar.className = "title-bar";
  setTitleBar(bar, "loading.txt");

  const body = document.createElement("div");
  body.className = "case-intro-body";

  const track = document.createElement("div");
  track.className = "case-loading-track";
  track.setAttribute("aria-hidden", "true");

  const blocks = Array.from({ length: 14 }, () => {
    const block = document.createElement("span");
    track.append(block);
    return block;
  });

  const label = document.createElement("p");
  label.className = "case-loading-label";
  label.setAttribute("role", "status");
  label.textContent = "Loading";

    const dots = document.createElement("span");
    dots.className = "case-loading-dots";
    dots.setAttribute("aria-hidden", "true");
    label.append(dots);

  body.append(track, label);
  panel.append(bar, body);
  $("#desktop").append(panel);
  introWindow = panel;

  // This is a staged transition, not a measure of network progress.
  const still = reducedMotion.matches;
  const duration = still ? 700 : 2000 + Math.random() * 2500;

  if (still) {
    await sleep(duration);
    if (run !== introRun) return;
  } else {
    const start = performance.now();

    for (const [index, block] of blocks.entries()) {
      const due = start + duration * ((index + 1) / blocks.length);
      await sleep(Math.max(0, due - performance.now()));
      if (run !== introRun) return;
      block.classList.add("is-filled");
    }

    // Give the completed bar a brief moment on screen.
    await sleep(100);
    if (run !== introRun) return;
  }

  setTitleBar(bar, "question.txt");
  panel.classList.add("is-question");

  const text = document.createElement("p");
  text.className = "case-intro-question";
  body.replaceChildren(text);

  if (reducedMotion.matches) {
    text.textContent = question;
  } else {
    text.classList.add("is-typing");

    for (const character of question) {
      if (run !== introRun) return;
      text.textContent += character;
      await sleep(16 + Math.random() * 18);
    }

    if (run !== introRun) return;
    text.classList.remove("is-typing");
  }

  // The future case-study barrage can listen for this event.
  window.dispatchEvent(new CustomEvent("bayeux:intro-complete", {
    detail: { caseId, title, category }
  }));
}

function drawPlaceholder(fragment, isDetail) {
  const marks = Array.from({ length: 42 }, (_, i) => {
    const x = i * 15;
    const y =
      140 +
      Math.sin(i * 0.27 + fragment.seed) * 53 +
      Math.cos(i * 0.83) * 18;

    return `<path d="M${x} ${y}l9 -12m-5 15l10 -12"/>`;
  }).join("");

  const viewBox = isDetail ? "195 60 220 205" : "0 0 620 280";

  return `
    <svg class="paste"
         viewBox="${viewBox}"
         preserveAspectRatio="xMidYMid slice"
         aria-hidden="true">
      <rect width="620" height="280" fill="${fragment.paper}"/>
      <path d="M0 56H620M0 66H620M0 224H620M0 234H620"
            stroke="${fragment.ink}" opacity=".55" fill="none"/>
      <g fill="none" stroke="${fragment.ink}"
         stroke-width="3" stroke-linecap="round">
        ${marks}
      </g>
    </svg>
  `;
}

function pasteImage(slot, fragment, isDetail) {
  if (!fragment.image) {
    slot.innerHTML = drawPlaceholder(fragment, isDetail);
    return;
  }

  const image = new Image();
  image.src = isDetail ? fragment.detail || fragment.image : fragment.image;
  image.alt = isDetail ? fragment.detailAlt || "" : fragment.alt || "";
  image.className = "paste";
  slot.replaceChildren(image);
}

async function playCollage() {
  const section = $(".image-window").parentElement;
  const noteWindow = $(".note-window");
  const note = $("#note");

  const artWindows = [
    { window: $(".image-window"), slot: $("#image") },
    { window: $(".detail-window"), slot: $("#detail") }
  ];

  for (let i = 0; i < 2; i += 1) {
    const windowElement = document.createElement("div");
    windowElement.className = "window";
    windowElement.innerHTML = `
      <div class="title-bar"></div>
      <div class="image-slot"></div>
    `;
    section.insertBefore(windowElement, noteWindow);

    artWindows.push({
      window: windowElement,
      slot: windowElement.querySelector(".image-slot")
    });
  }

  const allWindows = [...artWindows.map((item) => item.window), noteWindow];

    let fadeInProgress = null;

  function fadeScene() {
    if (fadeInProgress) return fadeInProgress;

    fadeInProgress = (async () => {
      for (const element of [...allWindows].reverse()) {
        if (element.hidden) continue;

        if (!reducedMotion.matches) {
          const fade = element.animate(
            [{ opacity: getComputedStyle(element).opacity }, { opacity: 0 }],
            { duration: 140, fill: "forwards" }
          );

          await fade.finished;
          element.hidden = true;
          fade.cancel();
        } else {
          element.hidden = true;
        }

        // Clear any opacity captured during an interrupted entrance.
        element.style.removeProperty("opacity");
      }
    })().finally(() => {
      fadeInProgress = null;
    });

    return fadeInProgress;
  }

  stopCollage = () => {
    if (collageStopped) return fadeInProgress ?? Promise.resolve();
    collageStopped = true;

    // If the normal fade is already running, let it finish.
    if (fadeInProgress) return fadeInProgress;

    for (const element of allWindows) {
      if (element.hidden) continue;

      // Preserve the exact position and opacity before cancelling motion.
      const computed = getComputedStyle(element);
      const transform = computed.transform;
      const opacity = computed.opacity;

      element.style.transform = transform;
      element.style.opacity = opacity;

      for (const animation of element.getAnimations()) {
        animation.cancel();
      }
    }

    return fadeScene();
  };

  allWindows.forEach((element, index) => {
    element.classList.add("collage-window");
    element.style.zIndex = String(index + 1);
    element.hidden = true;
  });

  // All coordinates are in cqw, relative to the 16:9 desktop.
  // Box format: [left, top, width, height].
  const scenes = [
    {
      image: "images/crossing.jpg",
      label: "Type-art study of a Bayeux Tapestry crossing scene",
        fullTone: true,
        linenCutoff: 0.94,
        threadCutoff: 0.22,
      origin: [24, 11],
      files: ["crossing / upper field.txt", "crossing / right edge.txt",
              "crossing / lower band.txt", "crossing / margin.txt"],
      boxes: [
        [23, 8.5, 32, 19],
        [52, 13, 23, 17],
        [39, 25, 30, 11],
        [26, 23, 17, 10]
      ],
      noteBox: [34, 37, 32],
      noteTitle: "start here.txt",
      note: "The Bayeux Tapestry recontextualised history.\nPress a switch to open a file and see how it too has been recontextualised."
    },
    {
      image: "images/cavalry.jpg",
      label: "Type-art study of mounted figures in the Bayeux Tapestry",
        fullTone: true,
        linenCutoff: 0.94,
        threadCutoff: 0.22,
      origin: [24, 11],
      files: ["cavalry / left field.txt", "cavalry / upper band.txt",
              "cavalry / right field.txt", "cavalry / lower edge.txt"],
      boxes: [
        [38, 13, 24, 20],
        [46, 8, 24, 15],
        [49, 20, 25, 15],
        [31, 28, 23, 8]
      ],
      noteBox: [40, 37, 30],
      noteTitle: "working note.txt",
      note: "Irony takes on a different meaning when the next scene is stitched by someone else.\nPress any switch to open a file and see a case of recontextualisation."
    },
    {
  image: "images/harold-oath-at-bayeux.jpg",
  label: "Harold reaches between two reliquaries.",
  fit: "contain",
  fullTone: true,
  linenCutoff: 0.94,
  threadCutoff: 0.22,
  origin: [24, 10],
  fit: "contain",
files: ["reliquary edge.txt", "cloak.txt", "legs.txt", "reaching gesture.txt"],
boxes: [
  [37, 14, 8, 16],
  [49, 18, 14, 13],
  [44, 26, 17, 10],
  [38, 8, 25, 16]
],
noteBox: [29, 37, 30],
  noteTitle: "oath note.txt",
  note: "The Bayeux Tapestry is a story of conquest, but what if the story was told by someone else?\nPress any switch to open a file and see how it has been recontextualised."
},
{
  image: "images/hastings-cavalry-and-shield-wall.jpg",
  label: "Mounted soldiers face a line of shields at Hastings.",
  fit: "contain",
  fullTone: true,
  linenCutoff: 0.94,
  threadCutoff: 0.19,
  origin: [24, 10],
  fit: "contain",
files: ["left rider.txt", "outer shields.txt", "lower edge.txt", "horse and shield line.txt"],
boxes: [
  [23, 12, 16, 20],
  [65, 10, 12, 24],
  [32, 27, 35, 9],
  [34, 8.5, 37, 21.5]
],
noteBox: [42, 37, 30],
  noteTitle: "hastings note.txt",
  note: "Is a story ever just a story?\nLets see how someone else may interpret it.\n Press a switch to see what story is told by someone else."
}
  ];

  const columns = 186;
  const rows = 48;
  const ramp = " .,:;irsXA253hMHGS#@";
  const artCache = new Map();

async function imageToTypeArt(scene) {
  const { image: src, fit = "cover", crop = [0, 0, 1, 1] } = scene;

  if (artCache.has(src)) return artCache.get(src);

    const image = new Image();
    image.src = src;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = columns;
    canvas.height = rows;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, columns, rows);

    // Crop to the displayed proportions of the character grid.
    // A Courier character is roughly 0.6 times the declared font size.
    const targetAspect = (columns * 0.465 * 0.6) / (rows * 0.5025);

const [left, top, width, height] = crop;
let sx = left * image.naturalWidth;
let sy = top * image.naturalHeight;
let sw = width * image.naturalWidth;
let sh = height * image.naturalHeight;

if (fit === "contain") {
  // Fit the selected detail into the character grid without stretching it.
  const sourceAspect = sw / sh;
  const dw = columns * Math.min(1, sourceAspect / targetAspect);
  const dh = rows * Math.min(1, targetAspect / sourceAspect);

  ctx.drawImage(
    image, sx, sy, sw, sh,
    (columns - dw) / 2, (rows - dh) / 2, dw, dh
  );
} else {
  // Preserve the existing centre-crop behaviour for crossing and cavalry.
  const coverWidth = Math.min(sw, sh * targetAspect);
  const coverHeight = Math.min(sh, sw / targetAspect);
  sx += (sw - coverWidth) / 2;
  sy += (sh - coverHeight) / 2;

  ctx.drawImage(
    image, sx, sy, coverWidth, coverHeight,
    0, 0, columns, rows
  );
}

    const { data } = ctx.getImageData(0, 0, columns, rows);
    const stitchRamp = " .,:;irsXA253hMHGS#@";
const clamp = (value) => Math.max(0, Math.min(1, value));
const lines = [];
const fullToneRamp = " .,:;-+=*#%@"

for (let y = 0; y < rows; y += 1) {
  let line = "";

  for (let x = 0; x < columns; x += 1) {
    const p = (y * columns + x) * 4;
    const r = data[p] / 255;
    const g = data[p + 1] / 255;
    const b = data[p + 2] / 255;

    if (scene.fullTone) {
  // Padding around a contained image is not part of the drawing.
  if (data[p + 3] < 128) {
    line += " ";
    continue;
  }

  const lightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const colourSpread = Math.max(r, g, b) - Math.min(r, g, b);
  const whitePoint = scene.linenCutoff ?? 0.94;

  // Map pale linen to light punctuation, rather than deleting it.
  const tone = clamp((whitePoint - lightness) / (whitePoint - 0.24));

  // Give coloured stitching extra weight without darkening everything.
  const thread = clamp(
    (colourSpread - (scene.threadCutoff ?? 0.20)) / 0.30
  );

  const ink = clamp(Math.pow(tone, 1.3) + thread * 0.20);
  line += fullToneRamp[Math.round(ink * (fullToneRamp.length - 1))];

  continue;
}

    // Give the picture actual blank space, not a haze of tiny dots.
    line += ink < 0.12
      ? " "
      : stitchRamp[Math.round(Math.pow(ink, 1.12) * (stitchRamp.length - 1))];
  }

  lines.push(line);
}

    const result = lines.join("\n");
    artCache.set(src, result);
    return result;
  }

  function placeWindow(element, [x, y, width, height]) {
    Object.assign(element.style, {
      left: `${x}cqw`,
      top: `${y}cqw`,
      width: `${width}cqw`,
      height: height == null ? "auto" : `${height}cqw`,
      transform: "none"
    });
  }

  function pasteCrop(item, scene, box, drawing, index) {
    const pre = document.createElement("pre");
    pre.className = "scene-art";
    pre.textContent = drawing;

    // Every copy starts at the same point on the desktop.
    // Compensate for the window's border and title bar.
    pre.style.setProperty("--art-left", `calc(${scene.origin[0] - box[0]}cqw - 1px)`);
    pre.style.setProperty("--art-top", `calc(${scene.origin[1] - box[1] - 1.65}cqw - 1px)`);

    if (index === 0) {
      pre.setAttribute("role", "img");
      pre.setAttribute("aria-label", scene.label);
    } else {
      pre.setAttribute("aria-hidden", "true");
    }

    item.slot.replaceChildren(pre);
  }

  async function openAndPlace(element, [dx, dy], populate) {
    if (collageStopped) return;
    element.hidden = false;

    if (reducedMotion.matches) {
      populate();
      return;
    }

    const offset = `translate(${dx}cqw, ${dy}cqw)`;
    element.style.transform = offset;

    try {
      await element.animate(
        [
          { opacity: 0, transform: `${offset} scale(.98)` },
          { opacity: 1, transform: offset }
        ],
        { duration: 180, easing: "ease-out" }
      ).finished;

      await sleep(130);
      if (collageStopped) return;
      populate();

      await sleep(160);
      if (collageStopped) return;

      const slide = element.animate(
        [{ transform: offset }, { transform: "none" }],
        { duration: 480, easing: "cubic-bezier(.22,.75,.22,1)", fill: "forwards" }
      );

      await slide.finished;
      if (collageStopped) return;
      element.style.transform = "none";
      slide.cancel();
    } catch (error) {
      // Cancelling an in-flight animation rejects its finished promise.
      if (!collageStopped || error.name !== "AbortError") throw error;
    }
  }

  async function typeNote(text) {
    if (collageStopped) return;

    if (reducedMotion.matches) {
      note.textContent = text;
      return;
    }

    note.classList.add("is-typing");

    for (const character of text) {
      if (collageStopped) return;

      if (reducedMotion.matches) {
        note.textContent = text;
        break;
      }

      note.textContent += character;
      await sleep(character === "\n" ? 280 : 22 + Math.random() * 32);
    }

    if (!collageStopped) note.classList.remove("is-typing");
  }

  // Load both images once. If one fails, the other can still run.
  const availableScenes = [];

  for (const scene of scenes) {
    try {
      availableScenes.push({ ...scene, drawing: await imageToTypeArt(scene) });
    } catch (error) {
      console.warn(`Could not create type art from ${scene.image}`, error);
    }
  }

    if (collageStopped) return;

  if (!availableScenes.length) {
    setTitleBar(noteWindow.querySelector(".title-bar"), "image sources.txt");
    placeWindow(noteWindow, [33, 22, 34]);
    note.textContent =
      "No source images loaded.\nCheck images/crossing.jpg and images/cavalry.jpg, then open the page through your local server.";
    noteWindow.hidden = false;
    return;
  }

  let sceneIndex = 0;

    while (!collageStopped) {
    const scene = availableScenes[sceneIndex];
    const still = reducedMotion.matches;
    const vary = (amount) => still ? 0 : (Math.random() - 0.5) * amount;

    const boxes = scene.boxes.map(([x, y, width, height]) => [
      x + vary(2.4),
      y + vary(1.6),
      width + vary(2.8),
      height + vary(1.4)
    ]);

    allWindows.forEach((element) => { element.hidden = true; });
    note.textContent = "";

    artWindows.forEach((item, index) => {
      item.slot.replaceChildren();
      placeWindow(item.window, boxes[index]);
      setTitleBar(item.window.querySelector(".title-bar"), scene.files[index]);
    });

    placeWindow(noteWindow, [
      scene.noteBox[0] + vary(2),
      scene.noteBox[1] + vary(1),
      scene.noteBox[2] + vary(2)
    ]);

    setTitleBar(noteWindow.querySelector(".title-bar"), scene.noteTitle);

    const offsets = [[-3, 1], [3, -1.5], [2, 2], [-2, 1.5]];

    for (const [index, item] of artWindows.entries()) {
      await openAndPlace(item.window, offsets[index], () => {
        pasteCrop(item, scene, boxes[index], scene.drawing, index);
      });
    }

        await openAndPlace(noteWindow, [2, 1], () => {});
    await typeNote(scene.note);

    if (collageStopped || reducedMotion.matches) return;

    await sleep(6500);
    if (collageStopped) return;

    await fadeScene();
    if (collageStopped) return;

    sceneIndex = (sceneIndex + 1) % availableScenes.length;
    await sleep(260);
  }
}

buildFolders();

window.addEventListener("bayeux:case-selected", (event) => {
  showCaseIntro(event.detail).catch((error) => {
    console.error("Could not show case intro:", error);
  });
});

playCollage().catch((error) => {
  console.error("Could not play collage:", error);
});

if (location.hostname === "127.0.0.1" && location.port === "8000") {
  const picoEvents = new EventSource("/pico-events");

  picoEvents.addEventListener("message", (event) => {
    handlePicoLine(event.data);
  });
}