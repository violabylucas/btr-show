const groups = [
  {
    label: "ARTIST INSPIRATION",
    titles: [
      "Walthamstow Tapestry",
      "David Hockney — A Year in Normandie",
      "The Keiskamma Tapestry",
      "A Stitch in Time",
      "Coruscant Tapestry",
      "Overlord Embroidery"
    ]
  },
  {
    label: "REPLICAS",
    titles: [
      "1066: A Medieval Mosaic",
      "Alderney Bayeux Tapestry",
      "Britain’s Bayeux Tapestry"
    ]
  },
  {
    label: "MODERN HISTORY",
    titles: [
      "The AI Tapestry",
      "The Trollers v the Scrollers"
    ]
  },
  {
    label: "POLITICAL COMMENTARY",
    titles: [
      "The Franco-British Loan",
      "Modern Bayeux Tapestry — Iraq War",
      "The Birmingham Tapestry",
      "Bye-EU Tapestry",
      "The Black Gold Tapestry"
    ]
  },
  {
    label: "MERCHANDISE",
    titles: ["Liberty", "Farage Tie"]
  },
  {
    label: "ADVERTISEMENT",
    titles: [
      "Ta-Pastry",
      "Specsavers",
      "Mastercard’s Payeux Tapestry",
      "Game of Thrones Tapestry"
    ]
  }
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

// Approximate switch centres measured from the Illustrator screenshot.
// Array order corresponds to folder numbers 01–22.
// Array order determines the folder numbers, from 01 to 22.
const switchPositions = [
  [225, 489], // 01 — previously 21
  [257, 422], // 02 — previously 22
  [213, 335], // 03 — previously 01
  [280, 311], // 04
  [291, 230], // 05
  [356, 230], // 06
  [465, 236], // 07
  [524, 300], // 08
  [605, 311], // 09
  [715, 306], // 10
  [735, 459], // 11
  [745, 565], // 12
  [690, 634], // 13
  [716, 743], // 14
  [610, 712], // 15
  [540, 759], // 16
  [441, 743], // 17
  [351, 770], // 18
  [275, 765], // 19
  [280, 656], // 20
  [195, 668], // 21 — previously 19
  [202, 596]  // 22 — previously 20
];

// Spread the folders towards the edges to free up the centre.
const folderLayout = {
  left: 7,
  right: 95,
  top: 7,
  bottom: 91
};

function buildFolders() {
  const folders = $("#folders");
  const titles = groups.flatMap((group) => group.titles);

  folders.replaceChildren();

  switchPositions.forEach(([sourceX, sourceY], index) => {
    const fileNumber = String(index + 1).padStart(2, "0");
    const folder = document.createElement("span");
    const icon = document.createElement("span");

    folder.className = "folder";
    folder.title = `${fileNumber} — ${titles[index]}`;
    icon.className = "folder-icon";
    icon.setAttribute("aria-hidden", "true");
    folder.append(icon, fileNumber);

    const x = folderLayout.left
      + ((sourceX - 195) / (762 - 195))
      * (folderLayout.right - folderLayout.left);

    const y = folderLayout.top
      + ((sourceY - 230) / (770 - 230))
      * (folderLayout.bottom - folderLayout.top);

    place(folder, x, y);
    folders.append(folder);
  });
}

function setTitleBar(bar, title) {
  bar.innerHTML = '<span class="dot" aria-hidden="true"></span>'.repeat(3);

  const filename = document.createElement("span");
  filename.className = "filename";
  filename.textContent = title;
  bar.append(filename);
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
    element.hidden = false;

    if (reducedMotion.matches) {
      populate();
      return;
    }

    const offset = `translate(${dx}cqw, ${dy}cqw)`;
    element.style.transform = offset;

    await element.animate(
      [
        { opacity: 0, transform: `${offset} scale(.98)` },
        { opacity: 1, transform: offset }
      ],
      { duration: 180, easing: "ease-out" }
    ).finished;

    await sleep(130);
    populate();
    await sleep(160);

    const slide = element.animate(
      [{ transform: offset }, { transform: "none" }],
      { duration: 480, easing: "cubic-bezier(.22,.75,.22,1)", fill: "forwards" }
    );

    await slide.finished;
    element.style.transform = "none";
    slide.cancel();
  }

  async function typeNote(text) {
    if (reducedMotion.matches) {
      note.textContent = text;
      return;
    }

    note.classList.add("is-typing");

    for (const character of text) {
      if (reducedMotion.matches) {
        note.textContent = text;
        break;
      }

      note.textContent += character;
      await sleep(character === "\n" ? 280 : 22 + Math.random() * 32);
    }

    note.classList.remove("is-typing");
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

  if (!availableScenes.length) {
    setTitleBar(noteWindow.querySelector(".title-bar"), "image sources.txt");
    placeWindow(noteWindow, [33, 22, 34]);
    note.textContent =
      "No source images loaded.\nCheck images/crossing.jpg and images/cavalry.jpg, then open the page through your local server.";
    noteWindow.hidden = false;
    return;
  }

  let sceneIndex = 0;

  while (true) {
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

    if (reducedMotion.matches) return;

    await sleep(6500);

    for (const element of [...allWindows].reverse()) {
      if (!reducedMotion.matches) {
        await element.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 140 }
        ).finished;
      }

      element.hidden = true;
    }

    sceneIndex = (sceneIndex + 1) % availableScenes.length;
    await sleep(260);
  }
}

buildFolders();
playCollage();