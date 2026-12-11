const categories = {
  artist: "Artist inspiration",
  replicas: "Replicas",
  modern: "Modern history",
  political: "Political commentary",
  merchandise: "Merchandise",
  advertisement: "Advertisement"
};

// ===== EDIT YOUR CASE STUDIES HERE =====
// Keys are the printed switch / folder numbers. No exhibition.json lookup.
// This object is the only content and placement section you need to edit.
// Notes, reflections and images open in array order. Blank slots are skipped.
// box = [left edge, top edge, width], in desktop-width units (cqw).
// question x/y = center in % of desktop width/height; width = cqw or null (auto).
// answer x = center in %; y = top edge in cqw or null (follow question).
// answer width and gap = cqw. Images live in images/cases/NN/.
// "$HOME/.venvs/bayeux/bin/python" bridge.py /dev/cu.usbmodem2201 to run
const dossiers = {
  // SWITCH 01 — Walthamstow Tapestry
  "01": {
    title: "Walthamstow Tapestry",
    category: "artist",

    question: {
      text: "What would the Bayeux Tapestry look like if consumerism were the conqueror?",
      x: 58, y: 44, width: null
    },
    answer: {
      text: "In the *Bayeux Tapestry*, an army conquers a country. In Grayson Perry’s *Walthamstow Tapestry*, no army arrives. Instead, brand names appear throughout the story of a life, from birth to death. The danger is quieter: the things we buy can stop being just a way to express who we are and start telling us who we ought to be.",
      source: "Sources: Bayeux Museum; Victoria Miro, The Walthamstow Tapestry (2009 exhibition).",
      x: 25, y: 34, width: 43, gap: 1.2
    },

    notes: [
      { text: "The original tapestry is about 15 metres long. It begins with birth on the left and ends with death on the right, drawing on the *Seven Ages of Man*. Where Bayeux builds towards a battle, Perry sets his story across a whole lifetime. There is no single moment when consumerism takes over. Its presence builds as you read across the cloth.", 
        source: "Sources: Victoria Miro, 2009 exhibition press release; Factum Arte, The Walthamstow Tapestry.", box: [42, 2, 54] },
      { text: "The names woven into the tapestry can suggest more than the products they sell: status, comfort, or a sense of belonging. Victoria Miro describes the work as exploring the emotional pull of brands and our almost religious relationship with consumerism. If buying something can make us feel we belong, what happens when belonging starts to feel like something we have to buy?", 
        source: "Sources: Victoria Miro and Paragon, The Walthamstow Tapestry.", box: [49, 33, 34] },
      { text: "Perry drew the design in black and white across seven A1 sheets, then added colour digitally after the sheets were scanned. Factum Arte prepared the files, and Flanders Tapestries wove the work on a Jacquard loom. The connection to Bayeux is in the way the story unfolds across a long textile, not in how it was made: Perry’s work is woven, while Bayeux is embroidered.", 
        source: "Sources: Factum Arte, The Walthamstow Tapestry; Bayeux Museum.", box: [2, 2, 23] },
    ],
    reflections: [
      { text: "How much do these stories actually differ from each other?", box: [26, 2, 14] },
      { text: "How do the different ways of telling stories affect what we notice?", box: [82, 39, 15] },
    ],
    images: [
      { file: "01-full-detail.jpg", alt: "Full view of Grayson Perry’s Walthamstow Tapestry, from birth at the left to death at the right.", source: "Image source: Factum Arte, The Walthamstow Tapestry.", box: [4, 4, 46] },
      { file: "01-death-close-up.jpg", alt: "Woven figures, animals and buildings surrounded by brand names, including Coca-Cola, Ford and Starbucks.", source: "Image source: Bonnefantenmuseum, via Google Arts & Culture.", box: [64, 25, 28] },
      { file: "01-brand-close-up.png", alt: "Two tapestry details side by side: a pale figure with crossed hands and a red face with yellow eyes.", source: "Image source: Factum Arte, The Walthamstow Tapestry.", box: [3, 26, 36] }
    ]
  },

  // SWITCH 02 — David Hockney — A Year in Normandie
  "02": {
    title: "David Hockney — A Year in Normandie",
    category: "artist",

    question: {
      text: "What would the Bayeux Tapestry ask us to notice if there were no battle to look forward to?",
      x: 34, y: 37, width: 42
    },
    answer: {
      text: "The *Bayeux Tapestry* draws us towards a battle. David Hockney’s *A Year in Normandie* draws us along a landscape as it changes through the seasons. A tree coming into blossom isn’t a clue to what will happen at the end. It’s something to stop and look at in its own right. Hockney’s panorama asks us to pay attention to the changes we might miss when we’re waiting for something bigger to happen.",
      source: "Sources: Serpentine, David Hockney: A Year in Normandie and Some Other Thoughts about Painting; Bayeux Museum, The Bayeux Tapestry.",
      x: 64, y: 31, width: 42, gap: 1.2
    },

    notes: [
      { text: "Hockney keeps returning to the landscape around his Normandy home. A tree you recognise in one scene looks different farther along. Seeing it again is what makes the change visible: you remember how it looked before, and the difference becomes part of the story.", source: "Source: Serpentine, David Hockney: A Year in Normandie.", box: [3, 2, 46] },
      { text: "At roughly 90 metres long, the panorama is something you walk alongside. You can stop, go back, or look ahead, but you can’t see every detail at once. Like the *Bayeux Tapestry*, it asks you to carry what you’ve already seen into the next scene. Here, that might mean remembering the shape of a bare tree when you encounter it in leaf.", source: "Source: Serpentine, David Hockney: A Year in Normandie.", box: [53, 3, 43] },
      { text: "Hockney painted the scenes on an iPad. Brought together and printed as one long panorama, images made on a screen become a work you move past in person. What he takes from Bayeux isn’t embroidery. It’s the idea that a story can unfold across one long surface.", source: "Source: Serpentine, David Hockney: A Year in Normandie.", box: [4, 36, 34] },
    ],
    reflections: [
      { text: "If you stopped looking ahead to Hastings, which scene in the *Bayeux Tapestry* would you spend longer with?", box: [2, 28, 38] },
      { text: "What would you notice if you looked at the same place every day for a year?", box: [78, 17, 19] },
    ],
    images: [
      { file: "02-wide-with-people.avif", alt: "Wide view with people", source: "Image source: The Yorkshire Post.", box: [6, 6, 34] },
      { file: "02-seasons-change.jpg", alt: "Seasons changing", source: "Image source: Serpentine Galleries.", box: [58, 8, 36] },
      { file: "02-house-detail.jpeg", alt: "Detail of a house", source: "Image source: The Guardian, 11 March 2026.", box: [32, 23, 36] }
    ]
  },

  // SWITCH 03 — The Keiskamma Tapestry
  "03": {
    title: "The Keiskamma Tapestry",
    category: "artist",

    question: {
      text: "What would the Bayeux Tapestry look like if a community stitched its own history?",
      x: 67, y: 27, width: 48
    },
    answer: {
      text: "The *Bayeux Tapestry* tells the story of the Norman Conquest. The *Keiskamma Tapestry* also includes conquest, but it looks at it from the other side. Women from Hamburg and nearby communities in South Africa’s Eastern Cape stitched a history that puts Xhosa experience at its centre. Colonial violence and apartheid are part of that history, but so are everyday life, resistance and the first democratic elections. The community is not just the subject of the story. It helps decide how the story is told.",
      source: "Sources: BBC Culture, The ‘new Bayeux tapestries’ revealing hidden histories; Bayeux Museum, The Battle of Hastings.",
      x: 27, y: 29, width: 44, gap: 1.2
    },

    notes: [
      { text: "Scenes of rural life and Xhosa culture appear alongside scenes of colonial invasion and frontier warfare. Farther along, the embroidery depicts resistance to apartheid and ends with ballot boxes from South Africa’s first democratic elections in 1994. The work gives space to how people lived as well as to what was done to them.", 
        source: "Sources: BBC Culture, The ‘new Bayeux tapestries’ revealing hidden histories; Daily Maverick, The Keiskamma Tapestry.", box: [48, 21, 49] },
      { text: "Around 100 women from Hamburg and the surrounding area made the embroidery. They worked on separate panels that were joined into one continuous account. The stitchers added their names to the cloth. In Bayeux, stitched words help identify figures such as kings; in Keiskamma, they also tell us who made the work.", 
        source: "Sources: Daily Maverick, The Keiskamma Tapestry; BBC Culture, The ‘new Bayeux tapestries’ revealing hidden histories; CNN Style, Keiskamma Art Project.", box: [3, 3, 41] },
      { text: "The Keiskamma Art Project offered free embroidery training and paid women for their stitching. Its studio became a place to share memories and learn about local history. The finished embroidery is about 120 metres long, but it began with people working on individual panels. Joining those panels made a local account of history something that could be seen and read in public.", 
        source: "Sources: BBC Culture, The ‘new Bayeux tapestries’ revealing hidden histories; CNN Style, Keiskamma Art Project.", box: [51, 37, 45] },
    ],
    reflections: [
      { text: "How does the act of stitching create a sense of ownership over historical narratives?", box: [2, 21, 32] },
      { text: "Why does the *Bayeux Tapestry* not feature the names of the people who made it?", box: [66, 2, 31] },
    ],
    images: [
      { file: "03-wide.webp", alt: "wide view of the Keiskamma Tapestry", source: "Photo: Anthea Pokroy / Keiskamma Trust, via BBC Culture.", box: [5, 13, 32] },
      { file: "03-close-up.webp", alt: "close-up of the Keiskamma Tapestry", source: "Image source: BBC Culture, The ‘new Bayeux tapestries’ revealing hidden histories.", box: [64, 14, 28] },
      { file: "03-daily-life.avif", alt: "daily life scene in the Keiskamma Tapestry", source: "Photo: Keiskamma Trust, via The National.", box: [34, 28, 26] }
    ]
  },

  // SWITCH 04 — Cornelia Parker’s Magna Carta (An Embroidery)
  "04": {
    title: "Cornelia Parker’s Magna Carta (An Embroidery)",
    category: "artist",

    question: {
      text: "What would we know about the Bayeux Tapestry if we could see its edit history?",
      x: 34, y: 22, width: 42
    },
    answer: {
      text: "We might learn who chose the scenes, which captions changed, and whether anyone disagreed about how to tell the story. The *Bayeux Tapestry* lets us see the account that survives, but not a log of how it took shape. Cornelia Parker started with a record that *does* have an edit history: Wikipedia’s article on Magna Carta. She had its words, images and links stitched as they appeared on 15 June 2014. The article could keep changing online; the embroidery held that one version still.",
      source: "British Museum, “Everything you need to know about the Bayeux Tapestry”; British Library, “Magna Carta (An Embroidery)” (2015).",
      x: 25, y: 34, width: 45, gap: 1.2
    },

    notes: [
      { text: "Parker didn’t embroider Magna Carta itself. She chose Wikipedia’s article about it on the charter’s 799th anniversary, then made the work for the 800th anniversary in 2015. She explicitly drew on the shared labour of making the *Bayeux Tapestry*, but gave the words more space than the pictures. Her subject was not just the medieval document, but how people were describing it centuries later.", 
        source: "British Library, “Magna Carta (An Embroidery)” (2015); Ruskin School of Art, 800th-anniversary commission announcement.", box: [52, 2, 44] },
      { text: "The blue links still look like links, but in cloth there’s nowhere to click. The embroidery preserves the appearance of a Wikipedia article without giving us the same way to follow its references or compare earlier versions. It saves a page, not the trail of edits behind it.", 
        source: "Londonist, “Someone’s Embroidered Magna Carta’s Wikipedia Page” (2015).", box: [24, 20, 64] },
      { text: "Around 200 people helped make the embroidery. Prisoners working with Fine Cell Work stitched much of the text, and campaigner Doreen Lawrence stitched the word ‘justice’. Knowing who stitched a word changes how we might read it. At Bayeux, the people who put in those hours of needlework remain unknown.", 
        source: "British Library, “Magna Carta (An Embroidery)” (2015); Londonist (2015); British Museum, “Everything you need to know about the Bayeux Tapestry.", box: [52, 33, 44] },
    ],
    reflections: [
      { text: "If you could leave one note beside a Bayeux scene for future readers, what would you tell them to question?", box: [2, 1, 12] },
      { text: "Would you trust a story told by someone who never experienced it? Is that the point of stories?", box: [2, 25, 20] },
    ],
    images: [
      { file: "04-full.jpg", alt: "Visitors lean over a long glass case displaying the embroidered Wikipedia article at the British Library.", source: "Someone’s Embroidered Magna Carta’s Wikipedia Page” (2015).", box: [6, 10, 30] },
      { file: "04-wiki-logo.jpg", alt: "The Wikipedia globe, Magna Carta heading and blue links are stitched onto cloth.", source: "Photo via Londonist, “Someone’s Embroidered Magna Carta’s Wikipedia Page” (2015).", box: [64, 15, 29] },
      { file: "04-detail.jpg", alt: "A hand steadies the fabric beside loose threads and a partly stitched image of a figure in red robes.", source: "Photo via Londonist, “Someone’s Embroidered Magna Carta’s Wikipedia Page” (2015).", box: [37, 29, 25] },
    ]
  },

  // SWITCH 05 — Coruscant Tapestry
  "05": {
    title: "Coruscant Tapestry",
    category: "artist",

    question: {
      text: "If the Bayeux Tapestry swapped swords and longships for lightsabers and starships, who would look like the Empire, and who would look like the Rebels?",
      x: 63, y: 46, width: 72
    },
    answer: {
      text: "At first glance, William’s fleet might look like the Empire arriving, and Harold’s army like the Rebels fighting it off. But the *Bayeux Tapestry* shows Harold swearing an oath to William before taking the English throne. Put those scenes in that order, and William’s crossing can look less like an invasion and more like an attempt to claim what he believes is his. Aled Lewis’s *Coruscant Tapestry* retells six *Star Wars* films in a long stitched strip. Put the two works side by side and the question becomes: what does a story show us first to get us on one side?",
      source: "Bayeux Museum, “What is the Bayeux Tapestry about?”; Reading Museum, “Britain’s Bayeux Tapestry”; Aled Lewis, “The Coruscant Tapestry” (2014).",
      x: 26, y: 32, width: 51, gap: 1.2
    },

    notes: [
      { text: "Lewis made The *Coruscant Tapestry* for his 2014 solo exhibition *Such Pixels* in Los Angeles. It retells Episodes I–VI across one continuous strip, 30 feet long and only 13 inches high. In a film, one shot replaces another. Here, earlier and later scenes stay on the same cloth, so you can look back and decide where the story of the Empire begins.", 
        source: "Aled Lewis, “The Coruscant Tapestry” (2014).", box: [3, 2, 46] },
      { text: "Bayeux uses stitched Latin captions to tell us who is doing what. Lewis puts lines from the films in the border, in Aurebesh, the writing system used in *Star Wars*. You can recognise a scene without being able to read a word. If you do recognise the line, though, the border lets you hear a voice that the cloth itself can’t play.", 
        source: "Bayeux Tapestry inscriptions; Aled Lewis, “The Coruscant Tapestry” (2014).", box: [52, 2, 44] },
      { text: "Up close, the blocky figures are made of crosses, not pixels. Lewis worked in cotton thread on a fabric with room for seven stitches to the inch, with help from friends and family. The title *Such Pixels* points to the resemblance: a character can look like a video-game sprite from a distance, then resolve into individual stitches when you move closer.", 
        source: "Aled Lewis, “The Coruscant Tapestry” (2014); Laughing Squid, coverage of the work (2014).", box: [53, 33, 43] },
    ],
    reflections: [
      { text: "Are good guys and bad guys only a thing of fiction?", box: [2, 17, 20] },
      { text: "How does the medium change how you take in the story?", box: [78, 17, 19] },
    ],
    images: [
      { file: "05-full.jpg", alt: "Full image", source: "Artwork: Aled Lewis, The Coruscant Tapestry (2014). Image via the artist’s project page.", box: [6, 15, 44] },
      { file: "05-close-up.jpg", alt: "Close up", source: "Artwork: Aled Lewis, The Coruscant Tapestry (2014). Image via the artist’s project page.", box: [58, 8, 32] },
    ]
  },

  // SWITCH 06 — Overlord Embroidery
  "06": {
    title: "Overlord Embroidery",
    category: "artist",

    question: {
      text: "What if the ships in the Bayeux Tapestry were sailing towards Normandy?",
      x: 48, y: 43, width: 81
    },
    answer: {
      text: "They’d be sailing into the story told by the *Overlord Embroidery*. In 1066, William’s ships crossed from Normandy to England in a campaign of conquest. On D-Day in 1944, the Allied fleet crossed the Channel the other way, towards Nazi-occupied France. The makers of the *Overlord Embroidery* took Bayeux as their model, but used it to remember a campaign of liberation. The ships are going the other way, and so is the story: the shore that was once the point of departure is now the place the fleet is trying to reach.",
      source: "The D-Day Story, “Object 70 – The Overlord Embroidery”; Portsmouth City Council, “The D-Day Story joins Bayeux around Britain with free Overlord Embroidery tours.”",
      x: 72, y: 28, width: 44, gap: 1.2
    },

    notes: [
      { text: "Lord Dulverton commissioned the *Overlord Embroidery* in 1968 to commemorate those who took part in D-Day and the Battle of Normandy. The finished work runs for 83 metres across 34 panels. Like Bayeux, it gives the crossing a place in a much longer story: the ships don’t simply arrive at the beach. We see the fleet at sea before we see what happens on shore.", 
        source: "The D-Day Story, “Overlord Embroidery” and “How long did it take to cross to Normandy for D-Day?”", box: [49, 2, 47] },
      { text: "In panel 13, ships crowd the Channel. The D-Day Story notes that the vessels weren’t really that close together. But people who saw the fleet described ships in every direction. By bringing the vessels closer on the cloth, the panel makes room for something a precise record of their positions wouldn’t necessarily convey: what it felt like to see the sea filled with ships.", 
        source: "The D-Day Story, “How long did it take to cross to Normandy for D-Day?” (panel 13).", box: [3, 2, 43] },
      { text: "Sandra Lawrence used archive photographs to design many of the scenes, sometimes borrowing details from several images for a single panel. She made full-size paintings that the Royal School of Needlework used as templates. The stitchers built up the scenes with appliqué—pieces of fabric sewn onto a background—including pieces of actual uniforms. The finished panels bring together details from photographs and fabric from the period, without reproducing any single photograph exactly.", 
        source: "The D-Day Story, “Five things you may not know about the Overlord Embroidery” and “The D-Day Story Group Guide.”", box: [3, 32, 45] },
    ],
    reflections: [
      { text: "What are the day-to-day differences between a conquest and a liberation?", box: [75, 17, 22] },
    ],
    images: [
      { file: "06-overlord-crossing.jpg", alt: "Panel 13, the Allied fleet at sea.", source: "Overlord Embroidery, panel 13. Designed by Sandra Lawrence; made by the Royal School of Needlework. Image via The D-Day Story, Portsmouth.", box: [6, 13, 35] },
      { file: "06-overlord-gallery.jpg", alt: "A gallery view showing several Overlord panels together.", source: "Overlord Embroidery on display at The D-Day Story, Portsmouth. Image via The D-Day Story, “Object 70 – The Overlord Embroidery.”", box: [56, 15, 34] },
    ]
  },

  // SWITCH 07 — 1066: A Medieval Mosaic
  "07": {
    title: "1066: A Medieval Mosaic",
    category: "replicas",

    question: {
      text: "Can you copy the Bayeux Tapestry without making a single stitch?",
      x: 63, y: 48, width: 71
    },
    answer: {
      text: "The *Bayeux Tapestry*’s scenes are embroidered in wool on linen. Michael and Rachael Linton recreated those scenes with about three million tiny pieces of steel. Stand back and you can recognise the figures and lettering. Look closely and what you might have taken for thread is made of separate metal pieces. The mosaic copies what Bayeux shows, but not how it was made.",
      source: "Bayeux Museum, “The Bayeux Tapestry is an embroidery”; Hastings Online Times, “Medieval mosaic on display” (2016); RNZ, “Geraldine’s Marvellous Medieval Mosaic” (2016).",
      x: 24, y: 31, width: 42, gap: 1.2
    },

    notes: [
      { text: "The steel pieces came from the toothed discs that controlled patterns in industrial knitting machines. In the mosaic, those pieces no longer help a machine make a pattern in cloth: they become the pieces of the picture themselves. So even without a stitch, the copy has a connection to textile-making.", 
        source: "Hastings Online Times, “Medieval mosaic on display” (2016); RNZ, “Geraldine’s Marvellous Medieval Mosaic” (2016).", box: [3, 2, 43] },
      { text: "Michael Linton began the mosaic in New Zealand in 1979 and completed it in 2012 with help from his daughter Rachael, an artist and gilder. The change from thread to steel didn’t take handwork out of the picture. As Rye News reported, the individual pieces were painted using a very small brush. What looks like one patch of colour from a distance is built up piece by piece.", 
        source: "Hastings Online Times, “Medieval mosaic on display” (2016); Daily Info, “Michael A Linton discusses ‘1066: A Medieval Mosaic’”; Heidi Foster, Rye News, “Remembering 1066 in tiny steel” (2016).", box: [50, 2, 46] },
      { text: "The Lintons also imagined what might follow the surviving Bayeux scenes. The National Library of New Zealand records a publication with photographs of their reconstruction, which carries the story from the aftermath of Hastings to William’s coronation. Here there’s no surviving image to copy. The makers can keep the visual language of Bayeux, but they have to decide for themselves what comes next.", 
        source: "National Library of New Zealand, catalogue record for “1066: a medieval mosaic,” compiled by Michael A. Linton.", box: [51, 34, 45] },
    ],
    reflections: [
      { text: "If a copy depicts the symbols but not the methods, does it share the same purpose?", box: [2, 18, 21] },
      { text: "When does changing the medium change the image?", box: [77, 18, 20] },
    ],
    images: [
      { file: "07-mosaic.jpg", alt: "Full", source: "Michael and Rachael Linton, 1066: A Medieval Mosaic, detail. Image via Hastings Online Times, “Medieval mosaic on display.", box: [7, 14, 38] },
      { file: "07-close-up.JPG", alt: "close up", source: "Michael and Rachael Linton, 1066: A Medieval Mosaic, close-up of the steel pieces. Image via The Needle Files.", box: [60, 15, 29] },
    ]
  },

  // SWITCH 08 — Alderney Bayeux Tapestry
  "08": {
    title: "Alderney Bayeux Tapestry",
    category: "replicas",

    question: {
      text: "Who gets to finish the Bayeux Tapestry when its ending is missing?",
      x: 34, y: 47, width: 61
    },
    answer: {
      text: "Alderney’s stitchers picked up where the surviving embroidery leaves off. They stitched their own account of what happened after Hastings, right through to William’s coronation and a glimpse of the future White Tower. They didn’t find Bayeux’s ending. They made one, and left signs in the borders to tell us where it came from.",
      source: "Alderney Bayeux Tapestry Finale project; Visit Alderney, “Bayeux Tapestry Finale.”",
      x: 74, y: 31, width: 41, gap: 1.2
    },

    notes: [
      { text: "A puffin, a donkey and a toad stand for Alderney, Guernsey and Jersey. You can follow William’s story without spotting them. Look down at the border, though, and the islands have a place in it too.", source: "Alderney Bayeux Tapestry Finale project.", box: [49, 2, 47] },
      { text: "The outline of the White Tower points forward. It doesn’t show a finished tower standing there in 1066. The stitchers give William’s story an ending and, in the same scene, give us something to look ahead to.", source: "Alderney Bayeux Tapestry Finale project.", box: [3, 2, 43] },
      { text: "More than 400 people contributed stitches. The project brought people into Alderney Library to make something together and talk about Norman history. A missing piece of one object became the reason for a community to make another.", source: "Visit Alderney, “Bayeux Tapestry Finale”; BBC News, “Bayeux Tapestry ending made in Alderney.”", box: [4, 35, 44] },
    ],
    reflections: [
      { text: "What does an ending do?", box: [68, 24, 21] },
      { text: "", box: [60, 34, 22] },
    ],
    images: [
      { file: "08-coronation.jpg", alt: "Coronation", source: "Alderney Bayeux Tapestry Finale (2013), William’s coronation scene. Image via Berkhamsted Castle’s project page.", box: [6, 13, 35] },
      { file: "08-border.png", alt: "Border", source: "Alderney Bayeux Tapestry Finale (2013). Cropped detail via the Alderney Bayeux Tapestry Finale project.", box: [60, 14, 33] },
    ]
  },

  // SWITCH 09 — Britain’s Bayeux Tapestry
  "09": {
    title: "Britain’s Bayeux Tapestry",
    category: "replicas",

    question: {
      text: "What else gets copied when you copy the Bayeux Tapestry?",
      x: 63, y: 44, width: 51
    },
    answer: {
      text: "In the Reading replica, a figure wears underwear that isn’t there in the medieval embroidery. The Victorian stitchers worked from photographs, and Reading Museum traces the change to one of those photographs. They could copy what was in front of them faithfully and still end up with something different from Bayeux.",
      source: "Reading Museum, “Comparing the Bayeux and Reading tapestries”; “History of Britain’s Bayeux Tapestry.”",
      x: 24, y: 31, width: 43, gap: 1.2
    },

    notes: [
      { text: "The makers used hand-coloured photographs held by the South Kensington Museum. The underwear was already in their reference image. Looking at just the two embroideries, you might blame the stitchers for changing it. The photograph puts the change somewhere else.", source: "Reading Museum, “Comparing the Bayeux and Reading tapestries.”", box: [3, 2, 44] },
      { text: "The names of the Victorian stitchers are part of the replica. Reading Museum lists 35 women and also identifies the people who prepared drawings and assembled the work. For a copy of an embroidery whose makers we can’t name individually, this one tells us a great deal about who did what.", source: "Reading Museum, “History of Britain’s Bayeux Tapestry”; British Museum, “Everything you need to know about the Bayeux Tapestry.”", box: [51, 2, 45] },
      { text: "Elizabeth Wardle wanted England to have a copy of its own. The finished embroidery toured before coming to Reading in 1895. The copy gave people a chance to walk alongside the story without travelling to Bayeux.", source: "Reading Museum, “History of Britain’s Bayeux Tapestry.”", box: [53, 34, 43] },
    ],
    reflections: [
      { text: "How would these changes play out in different forms of media?", box: [10, 25, 21] },
      { text: "", box: [52, 35, 22] },
    ],
    images: [
      { file: "09-altered-figure.jpg", alt: "Side-by-side comparison showing the Reading replica figure wearing underwear on the left and the unclothed medieval Bayeux figure on the right.", source: "Image source: Reading Museum, “Comparing the Bayeux and Reading tapestries.”", box: [5, 14, 38] },
      { file: "09-detail.jpg", alt: "Embroidered colophon at the end of Britain’s Bayeux Tapestry crediting Elizabeth Wardle, Thomas Wardle, and the 35 Leek stitchers.", source: "Image source: Reading Museum, “History of Britain’s Bayeux Tapestry.”", box: [67, 15, 27] },
      { file: "09-historic.jpg", alt: "Archival black-and-white photograph of an early museum gallery with Britain’s Bayeux Tapestry mounted as a frieze high along the walls.", source: "Image source: Reading Museum, “History of Britain’s Bayeux Tapestry.”", box: [45, 22, 18] },
    ]
  },

  // SWITCH 10 — The Great Tapestry of Scotland
  "10": {
    title: "The Great Tapestry of Scotland",
    category: "replicas",

    question: {
      text: "Who would be in the Bayeux Tapestry if it told the history of a whole country?",
      x: 34, y: 27, width: 43
    },
    answer: {
      text: "The *Great Tapestry of Scotland* borrows a way of telling history in stitch, not the plot of the Norman Conquest. Its panels make room for people who farmed, fished and worked in mills as well as people remembered for battles and political events. You can move from a moment that changed who ruled to a scene that shows how people made a living.",
      source: "The Great Tapestry of Scotland, “Two Nations, Two Tapestries” and “The History of the Great Tapestry.”",
      x: 50, y: 31, width: 43, gap: 1.2
    },

    notes: [
      { text: "Put a fishing scene beside a battle and neither has to explain the other. The panels give ordinary work a place in the same history as the events that usually get the dates and names.", source: "The Great Tapestry of Scotland, “The History of the Great Tapestry.”", box: [49, 2, 47] },
      { text: "The panel about St Margaret gives us a thread to follow out of the story of the Conquest. Her family fled north. Through her, an event that Bayeux tells as a struggle for England’s throne becomes part of a story about what happened in Scotland.", source: "The Great Tapestry of Scotland, “Two Nations, Two Tapestries.”", box: [72, 18, 23] },
      { text: "Alexander McCall Smith originated the project, Andrew Crummy designed it, Alistair Moffat brought the history and Dorie Wilkie coordinated the stitching. Volunteers made the panels. The choice of whose lives to show is one part of the work; getting enough people together to stitch them is another.", source: "The Great Tapestry of Scotland, “The Making of the Tapestry.”", box: [3, 24, 25] },
    ],
    reflections: [
      { text: "", box: [41, 36, 21] },
      { text: "", box: [53, 36, 22] },
    ],
    images: [
      { file: "10-gallery-view.png", alt: "Wide interior view of The Great Tapestry of Scotland gallery in Galashiels, with embroidered panels displayed in angled wooden cases beneath a faceted ceiling.", source: "Image source: The Great Tapestry of Scotland.", box: [7, 13, 33] },
      { file: "10-volunteers.jpg", alt: "A volunteer stitcher working by hand on a panel depicting ships and coastal scenes in a bright workshop.", source: "Image source: The Great Tapestry of Scotland, “The Making of the Tapestry.”", box: [61, 14, 32] },
    ]
  },

  // SWITCH 11 — The AI Tapestry
  "11": {
    title: "The AI Tapestry",
    category: "modern",
    secondaryCategory: "replicas",

    question: {
      text: "What if the Bayeux Tapestry could keep adding scenes?",
      x: 64, y: 40, width: 68
    },
    answer: {
      text: "Tristan Hotham’s *AI Tapestry* uses Bayeux’s visual language to tell a history of artificial intelligence. It looks stitched, but it’s built in code. You can open a scene and read about what it shows, and the maker can add another without needing another piece of linen. The harder question is what deserves to be the next scene.",
      source: "Tristan Hotham, “The AI Tapestry,” interactive project and GitHub repository.",
      x: 27, y: 31, width: 44, gap: 1.2
    },

    notes: [
      { text: "The short captions look like the words you might find stitched above a medieval figure. Open a scene and there’s a different kind of writing: an explanation and links to sources. The caption gets you looking; the links give you somewhere to go if you want to check the story.", source: "Tristan Hotham, “The AI Tapestry,” interactive project.", box: [3, 2, 45] },
      { text: "The outlines and filled shapes suggest stitches, but they’re drawn by code. Unlike the steel mosaic, this isn’t a copy of Bayeux’s scenes in another material. It borrows the look of the cloth to make scenes that were never on it.", source: "Tristan Hotham, “The AI Tapestry,” interactive project and GitHub repository.", box: [51, 2, 45] },
      { text: "A new scene doesn’t have to go at the end. A digital history can also make room for something it missed earlier. That leaves a choice familiar from any long account of the past: which events do you give space to, and which do you pass over?", source: "Tristan Hotham, “The AI Tapestry,” GitHub repository; curatorial reading.", box: [54, 34, 42] },
    ],
    reflections: [
      { text: "How is this different to the Tapestry?", box: [12, 25, 21] },
      { text: "", box: [54, 37, 22] },
    ],
    images: [
      { file: "11-grab.png", alt: "Digital Bayeux-style scene from The AI Tapestry showing students asking a computer screen to 'WRITE MY ESSAY' beneath mock-Latin captions.", source: "Image source: Tristan Hotham, “The AI Tapestry.”", box: [6, 14, 36] },
      { file: "11-grab-two.png", alt: "Digital Bayeux-style scene depicting the 2015 founding of OpenAI with figures labelled SAMVEL, ELON, ILYA, and GREG under the banner 'PRO OMNI HVMANITATE'.", source: "Image source: Tristan Hotham, “The AI Tapestry.”", box: [58, 15, 36] },
    ]
  },

  // SWITCH 12 — The Trollers v the Scrollers
  "12": {
    title: "The Trollers v the Scrollers",
    category: "modern",
    secondaryCategory: "political",

    question: {
      text: "What if the Bayeux Tapestry showed a battle nobody had to leave their screen to join?",
      x: 34, y: 47, width: 62
    },
    answer: {
      text: "In Edith Pritchett’s *The Trollers v the Scrollers*, the title is enough to get a battle started. It gives two things people do online the names of opposing sides. But the same person might provoke someone in one moment and scroll straight past an argument in the next. If Bayeux showed that kind of battle, it would be hard to tell where one army ended and the other began.",
      source: "Edith Pritchett, “The Trollers v the Scrollers,” The Guardian (5 September 2026); reading of the title.",
      x: 74, y: 31, width: 41, gap: 1.2
    },

    notes: [
      { text: "The little “v” in the title makes two habits sound like opposing camps. Bayeux gives us armies we can follow across the cloth. Here, just from the title, it’s harder to tell where one side stops and the other begins.", source: "Edith Pritchett, “The Trollers v the Scrollers,” The Guardian; British Museum, “Bayeux Tapestry.”", box: [49, 3, 47] },
      { text: "A battle gives a storyteller a place to stop. Scrolling doesn’t offer much of an ending. Put those two ideas together and even deciding where to stop the story becomes part of the joke.", source: "Edith Pritchett, “The Trollers v the Scrollers,” The Guardian; curatorial reading of the title.", box: [3, 2, 43] },
      { text: "A troll and a scroller aren’t necessarily two different people. That makes the title a useful contrast with a battle scene: if you were drawing it, what would distinguish the person doing the provoking from the person watching it happen?", source: "Edith Pritchett, “The Trollers v the Scrollers,” The Guardian; curatorial reading of the title.", box: [3, 35, 44] },
    ],
    reflections: [
      { text: "What will the next Battle of Hastings look like?", box: [63, 22, 21] },
      { text: "", box: [55, 32, 22] },
    ],
    images: [
      { file: "12-frame.png", alt: "Comic panel in Bayeux Tapestry style showing two men scrolling on phones beside two podcasters and a winged 'TROLL' figure.", source: "Illustration: Edith Pritchett, “The Trollers v the Scrollers,” The Guardian (5 September 2026).", box: [6, 13, 33] },
      { file: "12-title.png", alt: "Screenshot of The Guardian article header for Edith Pritchett’s 'The Trollers v the Scrollers', showing a person lounging on a sofa scrolling through a long illustrated tapestry.", source: "Screenshot: The Guardian (5 September 2026).", box: [58, 14, 36] },
    ]
  },

  // SWITCH 13 — The Franco-British Loan
  "13": {
    title: "The Franco-British Loan",
    category: "political",

    question: {
      text: "Can the Bayeux Tapestry tell a new story without changing a stitch?",
      x: 64, y: 48, width: 42
    },
    answer: {
      text: "Yes. The cloth still shows the Norman Conquest, but France presented its loan to the British Museum as a sign of friendship. The new story isn’t stitched into the embroidery. It’s in the journey the object makes, and in what the two countries say that journey means.",
      source: "French Ministry for Europe and Foreign Affairs, Bayeux loan announcement; UK Government, “Bayeux Tapestry to go on display at the British Museum in 2026.”",
      x: 24, y: 31, width: 41, gap: 1.2
    },

    notes: [
      { text: "In Bayeux, the ships carry an army. In the loan announcements, the object travelling is the embroidery itself. The same crossing can sit inside a story about conquest or a story about cooperation, depending on which journey we’re talking about.", source: "French Ministry for Europe and Foreign Affairs, Bayeux loan announcement; Bayeux Museum, “What is the Bayeux Tapestry about?”", box: [4, 2, 43] },
      { text: "The loan was announced alongside loans in the other direction, including objects from Sutton Hoo and Lewis chessmen. These were loans, not a swap of ownership. The gesture depended on each side letting the other show objects it normally keeps.", source: "UK Government, “Bayeux Tapestry to go on display at the British Museum in 2026.”", box: [50, 2, 46] },
      { text: "Diplomats could speak about what the loan meant; conservators had to ask what moving the cloth might mean for the cloth itself. Concerns about transport were part of the debate. They aren’t, by themselves, evidence of damage.", source: "Museums Association, “Conservators debate Bayeux Tapestry risk as French voice fears over loan” (2025).", box: [52, 34, 44] },
    ],
    reflections: [
      { text: "", box: [44, 33, 21] },
      { text: "", box: [56, 33, 22] },
    ],
    images: [
      { file: "13-insta.png", alt: "Instagram post by @francediplo_en and @franceintheuk featuring a Bayeux-inspired graphic reading 'France and the United Kingdom' bordered by French and British flags.", source: "Screenshot: French Ministry for Europe and Foreign Affairs (@francediplo_en), Instagram.", box: [29, 7, 48] },
    ]
  },

  // SWITCH 14 — Modern Bayeux Tapestry — Iraq War
  "14": {
    title: "Modern Bayeux Tapestry — Iraq War",
    category: "political",

    question: {
      text: "What if the Bayeux Tapestry made you think twice about joining the army?",
      x: 54, y: 47, width: 81
    },
    answer: {
      text: "Darren Cullen’s Iraq War print uses a long, Bayeux-like strip for a comic connected to his anti-recruitment work *Join the Army*. The shape might make you expect a record of military achievement. Here it asks you to look at the gap between what recruitment promises and what going to war can mean.",
      source: "Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry,” artist’s edition page.",
      x: 64, y: 31, width: 54, gap: 1.2
    },

    notes: [
      { text: "'*Join the Army*' sounds like an invitation. Cullen uses it for work that questions recruitment instead. The title sets up one expectation, just as the Bayeux-like shape sets up another. Neither tells you how the work wants you to feel by the time you reach the end.", source: "Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry.”", box: [48, 2, 48] },
      { text: "The print is on paper, not cloth. At 210 centimetres long and 29.7 centimetres high, it keeps the proportions of a strip you read across. The reference to Bayeux is in the shape and the way the scenes follow one another, not in the stitches.", source: "Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry,” edition specifications.", box: [3, 2, 42] },
      { text: "Cullen offered the strip as an edition of 20 prints. It can hang on a wall in its own right, even though it comes out of a comic project. A form we might expect to find in a museum becomes something an individual can put up and read at home.", source: "Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry,” artist’s edition page.", box: [2, 33, 34] },
    ],
    reflections: [
      { text: "When is propaganda acceptable?", box: [45, 44, 21] },
      { text: "", box: [57, 34, 22] },
    ],
    images: [
      { file: "14-crop.jpg", alt: "Close-up of Darren Cullen’s Iraq War Bayeux Tapestry print showing paratroopers descending beside soldiers, flames, and fallen figures.", source: "Artwork: Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry.”", box: [3, 10, 32] },
      { file: "14-full.jpg", alt: "Full horizontal view of Darren Cullen’s Iraq War Bayeux Tapestry print, depicting modern warfare from Westminster to Iraq in a continuous frieze.", source: "Artwork: Darren Cullen, Spelling Mistakes Cost Lives, “Iraq War Bayeux Tapestry.”", box: [22, 37, 72] },
    ]
  },

  // SWITCH 15 — The Birmingham Tapestry
  "15": {
    title: "The Birmingham Tapestry",
    category: "political",

    question: {
      text: "How would the Bayeux Tapestry's stories be sung by the Tories?",
      x: 63, y: 40, width: 48
    },
    answer: {
      text: "In the Conservative Party’s *Birmingham Tapestry*, Labour politicians get the mock-medieval captions. The Conservatives used 61 satirical scenes to tell their version of Labour’s first two years in government. The party doesn’t have to appear in every scene to make its voice heard. You can hear it in what gets a caption and what the caption makes into a joke.",
      source: "Conservative Party, “The Birmingham Tapestry”; Political Advertising, “The Birmingham Tapestry” (2026).",
      x: 30, y: 31, width: 42, gap: 1.2
    },

    notes: [
      { text: "“Here Burnham Raiseth Tax” sounds like a caption telling you what a figure is doing. Read it aloud and the party’s voice comes through: it’s not just naming the person in the picture, it’s giving the audience a line to remember.", source: "Conservative Shop, “The Birmingham Tapestry: Here Burnham Raiseth Tax.”", box: [3, 2, 44] },
      { text: "The work was presented at the Conservative Party conference. That setting matters. Before it was a story someone might encounter on its own, it was a story a party was telling in a room full of people gathered for its conference.", source: "Political Advertising, “The Birmingham Tapestry” (2026); The Times, reporting on the Birmingham Tapestry.", box: [50, 3, 46] },
      { text: "You could buy scenes as merchandise. A caption taken out of the long sequence can stand on its own as a poster or appear on something you use. What began as one episode in a party’s version of events can travel as a joke on its own.", source: "Conservative Shop, Birmingham Tapestry range; Conservative Party, “The Birmingham Tapestry.”", box: [52, 34, 44] },
    ],
    reflections: [
      { text: "`When does removing the maker remove the message?", box: [56, 28, 21] },
      { text: "", box: [58, 35, 22] },
    ],
    images: [
      { file: "15-frame.png", alt: "Interactive viewer showing Scene 4 of The Birmingham Tapestry titled 'HERE KEMI DOTH BECOME LEADER' alongside protesting farmers on tractors.", source: "Screenshot: Conservative Party, “The Birmingham Tapestry.”", box: [6, 13, 35] },
      { file: "15-merch.png", alt: "Conservative Shop product page selling a 'Here Burnham Raiseth Tax' poster from The Birmingham Tapestry for £30.", source: "Screenshot: Conservative Shop, Birmingham Tapestry range.", box: [60, 14, 33] },
    ]
  },

  // SWITCH 16 — Bye-EU Tapestry
  "16": {
    title: "Bye-EU Tapestry",
    category: "political",

    question: {
      text: "Is it breaking news if the Bayeux Tapestry is used in propaganda?",
      x: 74, y: 57, width: 21
    },
    answer: {
      text: "The news in 2018 was that the *Bayeux Tapestry* might come to Britain. The Sun used that news to publish its own Bayeux-style version of Brexit. There’s a difference between the story it was reporting and the one it drew: the possible loan was news, but the scenes of defeat and victory were the paper’s way of telling readers what to make of Brexit.",
      source: "Oliver Harvey, The Sun, article introducing the Brexit-inspired “Bye-EU Tapestry” (2018).",
      x: 28, y: 18, width: 51, gap: 1.2
    },

    notes: [
      { text: "David Cameron goes abroad and returns with a broken sword. A sword can show defeat at a glance. It can’t tell you the terms of a negotiation. That gap is where the drawing does its work: it gives you a verdict without having to show all the steps.", source: "Oliver Harvey, The Sun, “Bye-EU Tapestry” feature (2018).", box: [48, 3, 48] },
      { text: "The newspaper makes blue passports part of its account of victory. A passport is something people might carry rather than a trophy won in battle. Putting it into this story gives an everyday object the job of showing readers what the paper thought had been won.", source: "Oliver Harvey, The Sun, “Bye-EU Tapestry” feature (2018).", box: [3, 2, 43] },
      { text: "The possible loan was what made Bayeux news in 2018. It did not make The Sun’s account of Brexit part of the museum story. The newspaper borrowed the embroidery to make an argument; the later loan was a different use of the same object.", source: "The Sun, “Bye-EU Tapestry” feature (2018); UK Government, Bayeux Tapestry loan announcement.", box: [14, 35, 43] },
    ],
    reflections: [
      { text: "Can we ever trust news to be unbiased?", box: [47, 14, 21] },
      { text: "", box: [59, 36, 22] },
    ],
    images: [
      { file: "16-frame-two.png", alt: "Section of The Sun’s Bye-EU Tapestry depicting Theresa May crowned alongside a blue British passport and politicians charging with bows and lances.", source: "Image source: The Sun, “Bye-EU Tapestry” feature (2018).", box: [5, 14, 36] },
      { file: "16-frame.png", alt: "Section of The Sun’s Bye-EU Tapestry showing the red £350m NHS bus on the White Cliffs of Dover next to Queen Elizabeth II and a corgi.", source: "Image source: The Sun, “Bye-EU Tapestry” feature (2018).", box: [58, 15, 37] },
      { file: "16-full.webp", alt: "Three horizontal strips from the original Bayeux Tapestry showing ships crossing the Channel, cavalry advancing, and foot soldiers meeting at Hastings.", source: "Image source: Bayeux Museum / Wikimedia Commons.", box: [36, 24, 26] },
    ]
  },

  // SWITCH 17 — The Black Gold Tapestry
  "17": {
    title: "The Black Gold Tapestry",
    category: "political",

    question: {
      text: "What if the Bayeux Tapestry ended without telling us who won?",
      x: 67, y: 48, width: 40
    },
    answer: {
      text: "Sandra Sawatzky’s *Black Gold Tapestry* follows what oil made possible and what it cost. At the end, a figure looks towards an oil derrick and towards wind turbines. The history reaches the present without settling what we’ll do next. There’s no final battle that can decide it for us.",
      source: "Sandra Sawatzky, The Black Gold Tapestry; MassArt Art Museum, Black Gold Tapestry catalogue.",
      x: 24, y: 31, width: 44, gap: 1.2
    },

    notes: [
      { text: "The last figure is Janus, who has two faces. Sawatzky puts oil on one side and wind power on the other. Neither disappears when you turn to look at the other. The ending keeps both in view instead of showing us a future in which one has already won.", source: "MassArt Art Museum, Black Gold Tapestry catalogue; WePresent, “Sandra Sawatzky: The Black Gold Tapestry.”", box: [3, 5, 45] },
      { text: "A vehicle associated with Ford appears in the main image, with an accident below it. You can look at the invention and then drop your eye to its consequences. As in Bayeux, what happens at the edge can change how you read what’s in the middle.", source: "MassArt Art Museum, Black Gold Tapestry catalogue; Smarthistory, “The Bayeux Tapestry.”", box: [50, 2, 46] },
      { text: "Sawatzky came to embroidery from filmmaking. In a film, a cut takes you away from the previous image. On this cloth, the earlier scene is still there if you look back. A story about inventions that changed the speed of life is told in a medium that gives you time to stop.", source: "WePresent, “Sandra Sawatzky: The Black Gold Tapestry”; MassArt Art Museum, Black Gold Tapestry catalogue.", box: [53, 37, 43] },
    ],
    reflections: [
      { text: "How will our ending be told?", box: [48, 14, 21] },
      { text: "", box: [60, 37, 22] },
    ],
    images: [
      { file: "17-detail-text.png", alt: "Embroidered panel from The Black Gold Tapestry showing smoking factory chimneys beneath dinosaurs and the stitched text 'COAL WAS ENERGY KING SPEWING POLLUTION AND WASTE'.", source: "Artwork: Sandra Sawatzky, The Black Gold Tapestry.", box: [5, 14, 38] },
      { file: "17-detail.png", alt: "Close-up of embroidered globes and wind figures from The Black Gold Tapestry, showing hand-stitched threads in blues and greens.", source: "Artwork: Sandra Sawatzky, The Black Gold Tapestry.", box: [60, 15, 34] },
      { file: "17-gallery.jpg", alt: "Gallery installation view of Sandra Sawatzky’s The Black Gold Tapestry mounted along red museum walls.", source: "Image source: MassArt Art Museum, The Black Gold Tapestry exhibition.", box: [37, 28, 25] },
    ]
  },

  // SWITCH 18 — Farage Tie
  "18": {
    title: "Farage Tie",
    category: "political",
    secondaryCategory: "merchandise",

    question: {
      text: "Can wearing the Bayeux Tapestry be used to make a political statement?",
      x: 54, y: 44, width: 41
    },
    answer: {
      text: "Nigel Farage wore a *Bayeux Tapestry* tie during the Rochester and Strood by-election. He linked it to invasion and to Rochester’s Norman keep. The tie didn’t need a new design to make that point. Wearing it there, and saying why, was enough to give the pattern a political meaning.",
      source: "The Telegraph, “Nigel Farage’s Bayeux Tapestry tie sold out in online stores” (2014).",
      x: 74, y: 31, width: 27, gap: 1.2
    },

    notes: [
      { text: "In the press photograph the tie is only a small part of what you see. The rest of the picture tells you where you are and who is wearing it. Show the same pattern on its own and you lose the setting that made it news.", source: "The Telegraph, “Nigel Farage’s Bayeux Tapestry tie sold out in online stores” (2014); photograph credited to Steve Finn.", box: [49, 4, 47] },
      { text: "Farage brought together two references: an embroidery about conquest and a Norman keep in the town where he was campaigning. That was his explanation for wearing it. Another person could wear the same pattern without making the same comparison.", source: "The Telegraph, “Nigel Farage’s Bayeux Tapestry tie sold out in online stores” (2014).", box: [3, 2, 43] },
      { text: "The coverage also treated the tie as something readers might want to buy. Reports of online stock shortages don’t tell us why individual people bought one. The same tie could be a political reference for the person wearing it and a medieval pattern for someone shopping for it.", source: "The Telegraph, “Nigel Farage’s Bayeux Tapestry tie sold out in online stores” (2014).", box: [4, 35, 43] },
    ],
    reflections: [
      { text: "Whose stories do we get to change for our own?", box: [40, 31, 21] },
      { text: "", box: [52, 32, 22] },
    ],
    images: [
      { file: "18-farage-tie.webp", alt: "Nigel Farage standing in a pub with Mark Reckless holding a pint and wearing a Bayeux Tapestry patterned tie.", source: "Photo: Steve Finn, via The Telegraph (2014).", box: [6, 17, 31] },
      { file: "18-mug.jpg", alt: "Close-up press photograph of Nigel Farage smiling outside a UKIP campaign office, showing the medieval figures on his Bayeux Tapestry tie.", source: "Photo: Reuters, via Daily Mail / The Telegraph (2014).", box: [73, 16, 19] },
      { file: "18-shop.jpg", alt: "Screenshot of the Fox & Chave online store listing for the £25 printed silk Bayeux Tapestry tie marked 'Out of Stock'.", source: "Screenshot: Fox & Chave, via The Telegraph (2014).", box: [41, 12, 28] },
    ]
  },

  // SWITCH 19 — Liberty
  "19": {
    title: "Liberty",
    category: "merchandise",

    question: {
      text: "What survives when the Bayeux Tapestry becomes a pattern?",
      x: 23, y: 28, width: 41
    },
    answer: {
      text: "Liberty lifts fragments from Bayeux and gives them a new rhythm. On the embroidery you look along the cloth to see what happens next. On a printed fabric, a shape you’ve just seen can come back again. You can recognise something from Bayeux without having to follow the story in order.",
      source: "Liberty, “About the Bayeux Tapestry Reimagined by Liberty”; TheIndustry.fashion, coverage of the British Museum collaboration.",
      x: 24, y: 31, width: 42, gap: 1.2
    },

    notes: [
      { text: "The selvedge is the finished edge of a fabric. Liberty uses that edge as part of the design. Bayeux’s borders run beside the story; on fabric sold to be cut and sewn, what happens to the edge depends on what somebody makes with it.", source: "Liberty, “About the Bayeux Tapestry Reimagined by Liberty.”", box: [47, 21, 44] },
      { text: "A comet can mark an event in a story or be a shape you recognise each time it appears in a pattern. Taking a motif out of its scene gives it room to do something different, but it also takes away the people and events that once told you how to read it.", source: "Liberty, “About the Bayeux Tapestry Reimagined by Liberty”; Bayeux Museum, scene-by-scene guide.", box: [50, 2, 46] },
      { text: "The collection puts Bayeux-derived designs on things you can wear or use, as well as fabric you can cut. There’s no fixed way to begin looking at a scarf. Fold it differently and the part of the pattern you see first changes too.", source: "Liberty, Bayeux Tapestry collection; TheIndustry.fashion, coverage of the British Museum collaboration.", box: [53, 34, 43] },
    ],
    reflections: [
      { text: "What changes when it is for profit?", box: [6, 26, 21] },
      { text: "", box: [53, 33, 22] },
    ],
    images: [
      { file: "19-cushion.jpg", alt: "Fringed velvet cushion from the Liberty x British Museum collection arranged with Bayeux ships, knights, and Halley’s Comet around a square frame.", source: "Image source: Liberty, Bayeux Tapestry collection.", box: [7, 13, 22] },
      { file: "19-flat.jpg", alt: "Square silk scarf printed with Bayeux Tapestry motifs in teal and gold, bordered by text reading 'THE BAYEUX TAPESTRY BY LIBERTY FOR THE BRITISH MUSEUM'.", source: "Image source: Liberty, Bayeux Tapestry collection.", box: [69, 14, 22] },
      { file: "19-merch.avif", alt: "Styled still life of the Liberty x British Museum collection featuring a cushion, silk tie, mug, notebook, and pocket squares.", source: "Image source: Liberty, Bayeux Tapestry collection.", box: [37, 15, 18] },
    ]
  },

   // SWITCH 20 — Ta-Pastry
  "20": {
    title: "Ta-Pastry",
    category: "advertisement",

    question: {
      text: "What if the Bayeux Tapestry gave a sausage roll its own epic?",
      x: 54, y: 47, width: 41
    },
    answer: {
      text: "Greggs’ *Ta-Pastry* gives a familiar snack the kind of long account you might expect for a conquest. It starts with a bakery story and goes on to give the sausage roll its own setbacks and triumphs. The joke works because the embroidery takes the subject more seriously than we expect to take our lunch.",
      source: "Greggs, “Unveiling the Greggs Ta-Pastry”; Great North Museum: Hancock, “Ta-Pastry.”",
      x: 74, y: 31, width: 41, gap: 1.2
    },

    notes: [
      { text: "The opening chapter gives us a founder on a bicycle in Newcastle. Bayeux has riders and ships to move its story forward. Here an everyday delivery is enough to get things started.", source: "Great North Museum: Hancock, “Ta-Pastry,” chapter guide.", box: [49, 6, 47] },
      { text: "The vegan sausage roll gets its own chapter. A disagreement that played out in the media is given a place in a mock-medieval chronicle. The campaign turns the row into something the product can be remembered for.", source: "Great North Museum: Hancock, “Ta-Pastry,” chapter guide; Greggs, “Unveiling the Greggs Ta-Pastry.”", box: [3, 2, 43] },
      { text: "Greggs commissioned Hawthorne & Heaney to make the embroidery, and the work went on display at the Great North Museum: Hancock. You could go to a museum and look at an advert at the pace you might look at a historical object. Getting people to spend that long with a sausage roll is part of what the format achieves.", source: "Greggs, “Unveiling the Greggs Ta-Pastry”; Great North Museum: Hancock, “Ta-Pastry.”", box: [3, 35, 45] },
    ],
    reflections: [
      { text: "", box: [42, 34, 21] },
      { text: "", box: [54, 34, 22] },
    ],
    images: [
      { file: "20-close-process.webp", alt: "Close-up of hands stitching a seagull over the blue and yellow Greggs logo inside a wooden embroidery hoop.", source: "Image source: Greggs / Hawthorne & Heaney, “Unveiling the Greggs Ta-Pastry.”", box: [5, 13, 35] },
      { file: "20-detail.jpg", alt: "Section of Greggs’ Ta-Pastry showing cheering figures raising sausage rolls aloft beneath mock-Latin inscriptions.", source: "Image source: Greggs / Great North Museum: Hancock, “Ta-Pastry.”", box: [62, 14, 32] },
      { file: "20-full.jpg", alt: "Full view of Greggs’ Ta-Pastry mounted on a gallery wall at the Great North Museum: Hancock with interpretive lecterns in front.", source: "Image source: Great North Museum: Hancock, “Ta-Pastry.”", box: [35, 24, 29] },
    ]
  },

  // SWITCH 21 — Specsavers
  "21": {
    title: "Specsavers",
    category: "advertisement",

    question: {
      text: "How much of the Bayeux Tapestry do you need to make a joke?",
      x: 23, y: 48, width: 41
    },
    answer: {
      text: "Specsavers keeps the figure associated with the arrow in Harold’s eye and changes a familiar slogan just enough to make it sound medieval. The long story leading up to Hastings isn’t on the poster. The advert counts on one detail being familiar enough to bring the rest to mind.",
      source: "Creative Moment, coverage of the Specsavers Bayeux campaign; Atlas OOH, Specsavers Bayeux campaign coverage.",
      x: 30, y: 38, width: 43, gap: 1.2
    },

    notes: [
      { text: "The arrow-in-the-eye figure is often identified as Harold, but the identification is debated. The advert can still work. It needs people to recognise the familiar version of the story, not to agree on exactly which figure the embroidery labels as Harold.", source: "British Museum, “Everything you need to know about the Bayeux Tapestry”; Creative Moment, Specsavers Bayeux campaign coverage.", box: [3, 2, 44] },
      { text: "“Should’ve goneth” keeps enough of the slogan for you to know what comes next. The ending on the verb belongs to the joke: it sounds old without asking anyone to read the Latin of the original captions.", source: "Creative Moment, Specsavers Bayeux campaign coverage; Atlas OOH, Specsavers Bayeux campaign coverage.", box: [50, 8, 46] },
      { text: "A poster has to earn a look from someone already on their way somewhere else. Bayeux gives you scene after scene to read. Specsavers chooses one figure and a few words, so you can get the joke without stopping to find out what happened before.", source: "Atlas OOH, Specsavers Bayeux campaign coverage; curatorial reading.", box: [52, 34, 44] },
    ],
    reflections: [
      { text: "", box: [43, 35, 21] },
      { text: "", box: [55, 35, 22] },
    ],
    images: [
      { file: "21-ad.png", alt: "Digital billboard showing Specsavers’ Bayeux Tapestry advert of King Harold with an arrow in his eye and the caption 'Should’ve goneth to Specsavers'.", source: "Image source: Specsavers / Creative Moment.", box: [4, 13, 81] },
      { file: "21-in-place.webp", alt: "Specsavers’ 'Should’ve goneth to Specsavers' Bayeux Tapestry poster displayed on a digital screen in a busy railway station.", source: "Image source: Atlas OOH, Specsavers Bayeux campaign coverage.", box: [53, 4, 45] },
    ]
  },

  // SWITCH 22 — Mastercard’s Payeux Tapestry
  "22": {
    title: "Mastercard’s Payeux Tapestry",
    category: "advertisement",

    question: {
      text: "What happens when the Bayeux Tapestry’s way of telling history is used to sell a vision of the future?",
      x: 54, y: 47, width: 73
    },
    answer: {
      text: "Mastercard’s *Payeux Tapestry* begins with ways people have paid and ends with ways the company thinks they might pay by 2030. The material doesn’t change when the story moves from things that happened to things that might happen. On one continuous strip, a forecast can look like the next chapter of history.",
      source: "Verge Magazine, “Mastercard’s Payeux Tapestry traces 3,000 years of payments history and imagines how AI will shop for us by 2030.”",
      x: 74, y: 31, width: 41, gap: 1.2
    },

    notes: [
      { text: "The early scenes give you a history to follow before the campaign asks you to look ahead. The order matters. Once you get used to reading each scene as something that followed the last, it takes a moment to notice when the work starts telling you what it thinks will follow instead.", source: "Verge Magazine, coverage of Mastercard’s Payeux Tapestry.", box: [49, 4, 47] },
      { text: "The last five of the 15 scenes look ahead. Their account of payments in 2030 is Mastercard’s forecast, not a record of how people will actually shop. If you stopped at that point in the strip, what would tell you that the kind of story had changed?", source: "Verge Magazine, coverage of Mastercard’s Payeux Tapestry.", box: [3, 2, 43] },
      { text: "Children’s drawings helped shape the design, and the finished work was woven. The campaign gives an imagined future for shopping a material form you can stand in front of. Unlike the embroidered *Bayeux Tapestry*, this cloth isn’t showing us its makers’ account of a past event all the way to the end.", source: "Verge Magazine, coverage of Mastercard’s Payeux Tapestry; Bayeux Museum, “The Bayeux Tapestry is an embroidery.”", box: [4, 35, 43] },
    ],
    reflections: [
      { text: "", box: [44, 36, 21] },
      { text: "", box: [56, 36, 22] },
    ],
    images: [
      { file: "22-close.jpg", alt: "A white-gloved handler unrolling Mastercard’s Payeux Tapestry to reveal the woven scene '2014–2016: Smartphones Become Digital Wallets'.", source: "Image source: Mastercard / Verge Magazine.", box: [6, 13, 30] },
      { file: "22-long.jpg", alt: "Angled gallery view of Mastercard’s Payeux Tapestry hanging on a wall, showing future scenes of machine-to-machine payments and robotic commerce.", source: "Image source: Mastercard / Verge Magazine.", box: [62, 14, 31] },
      { file: "22-wide.jpg", alt: "A white-gloved handler unrolling the full length of Mastercard’s Payeux Tapestry down a stone-tiled corridor.", source: "Image source: Mastercard / Verge Magazine.", box: [41, 16, 16] },
    ]
  },

  // SWITCH 23 — Game of Thrones Tapestry
  "23": {
    title: "Game of Thrones Tapestry",
    category: "advertisement",

    question: {
      text: "What would the Bayeux Tapestry look like if it told a completely fictional story?",
      x: 58, y: 54, width: null
    },
    answer: {
      text: "Jelly London’s illustrators studied Bayeux and borrowed motifs such as fallen horses, crowns and shields. Instead of recounting a conquest, the finished 87-metre work follows eight seasons of a fictional saga. Westeros is told in the form of a historical chronicle.",
      source: "Source: Ulster Museum, Game of Thrones Tapestry.",
      x: 50, y: null, width: 43, gap: 1.2
    },

    notes: [
      { text: "Tourism Northern Ireland and Tourism Ireland commissioned the work to celebrate the series’ place in Northern Ireland. Westeros was fictional; the filming locations the project helped promote were real.", source: "Source: Ulster Museum, Game of Thrones Tapestry.", box: [60, 2, 36] },
      { text: "Jelly London illustrated the scenes. Fergusons of Banbridge supplied the linen yarn, and Dash and Miller wove the cloth. Museum staff and textile-guild volunteers then added embroidery by hand.", source: "Source: Ulster Museum, Game of Thrones Tapestry.", box: [26, 8, 34] },
      { text: "The tapestry first went on display at Ulster Museum in 2017 and travelled to Bayeux in 2019. National Museums NI acquired it by donation in 2020. A tourism commission became part of a museum collection.", source: "Source: Ulster Museum, Game of Thrones Tapestry.", box: [2, 20, 23] },
    ],
    reflections: [
      { text: "How does the *Bayeux Tapestry*’s form help tell the story of Westeros?", box: [5, 2, 28] },
      { text: "How does a fictional story weave itself into a real place and its history?", box: [72, 39, 26] },
    ],
    images: [
      { file: "23-answer-battle-detail.png", alt: "Textile detail showing mounted riders and fighters with swords and shields.", source: "Screenshot: Ireland.com, Game of Thrones Tapestry.", box: [4, 4, 26] },
      { file: "23-commission-stag-sail.png", alt: "A stitched ship carrying figures beneath a sail marked with a stag.", source: "Screenshot: Ireland.com, Game of Thrones Tapestry.", box: [57, 6, 30] },
      { file: "23-making-iron-throne-detail.png", alt: "The cloth curves away from the viewer, with the Iron Throne between patterned borders.", source: "Image source: Ulster Museum, Game of Thrones Tapestry.", box: [4, 30, 18] },
      { file: "23-museum-exterior.JPG", alt: "Exterior of Ulster Museum, seen from the entrance steps.", source: "Photo: Bazonka / Wikimedia Commons · CC BY-SA 3.0.", box: [73, 33, 22] },
    ]
  },
};

const caseStudies = Object.entries(dossiers).map(([number, entry]) =>
  [Number(number), entry.title, entry.category, entry.secondaryCategory]
);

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

    const folder = document.createElement("button");
    folder.type = "button";
    folder.addEventListener("click", () => selectCase(id));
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

    folder.setAttribute("aria-label", folder.title);
    const icon = document.createElement("span");
    icon.className = "folder-icon";
    icon.setAttribute("aria-hidden", "true");

    folder.append(icon, fileNumber);
    place(folder, x, y);
    folders.append(folder);
  }
}

function selectCase(caseId) {
  const study = caseStudies.find(([id]) => id === caseId);
  const number = String(caseId).padStart(2, "0");
  const folder = document.querySelector(`.folder[data-switch="${number}"]`);

  if (!study || !folder) return;

  document.querySelectorAll(".folder.is-selected").forEach((item) => {
      item.classList.remove("is-selected");
  });
  folder.classList.add("is-selected");

  const title = study[1];
  backButton.hidden = false;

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

let stopCollage = () => Promise.resolve();
let introRun = 0;
let introWindow = null;

const dossierHoldMs = 90_000;
const dossierFadeMs = 140;
const dossierSessions = new WeakMap();
const caseClosures = new WeakMap();

function dossierIsPlaying(root) {
  return root.isConnected && !caseClosures.has(root);
}

function revealDossierPanel(root, panel) {
  if (!panel.isConnected) return;
  panel.classList.remove("dossier-waiting");
  dossierSessions.get(root).opened.push(panel);
}

function fadeCaseWindow(element) {
  if (!element) return Promise.resolve();
  const existing = caseClosures.get(element);
  if (existing) return existing;

  const session = dossierSessions.get(element);
  clearTimeout(session?.timer);
  const closing = Promise.resolve().then(async () => {
    const panels = session ? [...session.opened].reverse() : [element];
    try {
      for (const panel of panels) {
        if (!panel.isConnected) continue;
        if (!reducedMotion.matches) {
          const { opacity, transform } = getComputedStyle(panel);
          panel.style.opacity = opacity;
          panel.style.transform = transform;
          for (const animation of panel.getAnimations()) animation.cancel();
          const fade = panel.animate(
            [{ opacity }, { opacity: 0 }],
            { duration: dossierFadeMs, easing: "ease-out", fill: "forwards" }
          );
          await fade.finished.catch(() => {});
        }
        panel.remove();
      }
    } finally {
      element.remove();
      if (introWindow === element) introWindow = null;
    }
  });
  caseClosures.set(element, closing);
  return closing;
}


function dossierText(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function makeDossierWindow(parent, kind, title) {
  const panel = document.createElement("section");
  panel.className = `window collage-window dossier-window dossier-${kind}`;
  panel.setAttribute("aria-label", title);

  const bar = document.createElement("div");
  bar.className = "title-bar";
  setTitleBar(bar, title);

  const body = document.createElement("div");
  body.className = "dossier-body";

  panel.append(bar, body);
  parent.append(panel);
  return body;
}

async function typeDossierFormattedText(root, element, text) {
  const parts = text.split(/(\*[^*\n]+\*)/);

  if (parts.length === 1) {
    return typeDossierText(root, element, text);
  }

  for (const [index, part] of parts.entries()) {
    if (!part) continue;
    if (!dossierIsPlaying(root)) return false;

    const italic = index % 2 === 1;
    const segment = document.createElement(italic ? "i" : "span");
    element.append(segment);

    const words = italic ? part.slice(1, -1) : part;
    if (!(await typeDossierText(root, segment, words))) return false;
  }

  return true;
}

async function typeDossierText(root, element, text) {
  if (!dossierIsPlaying(root)) return false;

  if (reducedMotion.matches) {
    element.textContent = text;
    return true;
  }

  element.classList.add("is-typing");

  for (const character of text) {
    if (!dossierIsPlaying(root)) return false;

    if (reducedMotion.matches) {
      element.textContent = text;
      break;
    }

    element.textContent += character;

    let delay = 13 + Math.random() * 14;
    if (/[.!?]/.test(character)) delay += 95;
    else if (/[,;:]/.test(character)) delay += 40;

    await sleep(delay);
  }

  element.classList.remove("is-typing");
  return dossierIsPlaying(root);
}

// [left, top, width], in cqw. The desktop is 100 × 56.25cqw.
// Leave the middle band clear for the title card.
// Pick a fresh arrangement on each opening. Keep the notes above
// or to either side of the central title-and-answer pair.
function placeDossierPanel(panel, [left, top, width]) {
  Object.assign(panel.style, {
      left: `${left}cqw`,
      top: `${top}cqw`,
      width: `${width}cqw`
  });
}

async function playDossier(root, titleSteps, cards, photos, openingPanel) {
  if (photos.length) {
    await Promise.race([
        Promise.allSettled(photos.map(({ image }) => image.decode())),
        sleep(700)
    ]);
    if (!dossierIsPlaying(root)) return;

    const photoSpacing = 600;
    const photoWindows = photos.filter(({ panel }) => panel.isConnected);

    for (const [index, { panel }] of photoWindows.entries()) {
      if (index > 0 && photoSpacing > 0) await sleep(photoSpacing);
      if (!dossierIsPlaying(root)) return;

      revealDossierPanel(root, panel);
    }
  }
  await sleep(2500);
    if (!dossierIsPlaying(root)) return;
  revealDossierPanel(root, openingPanel);


  // Finish the title card before any other window appears.
  for (const { element, text, pause = 0 } of titleSteps) {
    if (pause) await sleep(pause);
    if (!(await typeDossierText(root, element, text))) return;
  }

  await sleep(reducedMotion.matches ? 350 : 650);
  if (!dossierIsPlaying(root)) return;

  // Layer by actual opening order, not by the type of window.
  let topLayer = 1;

  await Promise.all(cards.map(async ({ panel, copy, text, start }) => {
        await sleep(reducedMotion.matches ? Math.round(start / 2) : start);
        if (!dossierIsPlaying(root)) return;

        panel.style.zIndex = String(++topLayer);
        revealDossierPanel(root, panel);

        if (!await typeDossierFormattedText(root, copy, text)) return;
        panel.classList.add("dossier-copy-complete");
  }));

  if (!dossierIsPlaying(root)) return;
  const timer = setTimeout(async () => {
    if (introWindow !== root || !dossierIsPlaying(root)) return;
    const run = introRun;

    try {
      await fadeCaseWindow(root);

      // A switch pressed during the fade takes priority over idle playback.
      if (run !== introRun || introWindow !== null) return;
      backButton.hidden = true;


      document.querySelectorAll(".folder.is-selected").forEach((folder) => {
        folder.classList.remove("is-selected");
      });

      await playCollage();
    } catch (error) {
      console.error("Could not close the dossier or restart the idle collage:", error);
    }
  }, dossierHoldMs);

  dossierSessions.get(root).timer = timer;
}

function makeDossierPhotoWindows(root, folderNumber, photos) {
  return photos.filter(({ file }) => file?.trim()).map((asset) => {
      const body = makeDossierWindow(root, "photo", asset.alt);
      const panel = body.parentElement;
      placeDossierPanel(panel, asset.box);
      panel.classList.add("dossier-waiting");

      const image = new Image();
      image.alt = asset.alt;
      image.addEventListener("error", () => {
          console.warn(`Missing case ${folderNumber} image: ${asset.file}`);
          panel.remove();
        }, { once: true });
      image.src = `images/cases/${folderNumber}/${asset.file}`;
      body.append(image);
      if (asset.source) body.append(dossierText("p", "dossier-photo-source", asset.source));
      return { panel, image };
  });
}

function renderDossier(folderNumber) {
  const entry = dossiers[folderNumber];
  const { question, answer } = entry;
  const root = document.createElement("div");
  root.className = "dossier-stage";
  root.dataset.caseNumber = folderNumber;
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", entry.title);
  dossierSessions.set(root, { opened: [] });

  const photos = makeDossierPhotoWindows(root, folderNumber, entry.images);
  const opening = makeDossierWindow(root, "opening", entry.title);
  const openingPanel = opening.parentElement;
  openingPanel.style.zIndex = "1";
  openingPanel.style.left = `${question.x}%`;
  openingPanel.style.top = `${question.y}%`;
  if (question.width != null) {
    openingPanel.style.width = `${question.width}cqw`;
    openingPanel.style.maxWidth = `${question.width}cqw`;
  }
  openingPanel.classList.add("dossier-waiting");

  function reserveTitleSpace(element, fullText) {
    const wrapper = document.createElement("div");
    wrapper.className = "dossier-title-slot";
    const sizingCopy = element.cloneNode(false);
    sizingCopy.classList.add("dossier-title-size");
    sizingCopy.setAttribute("aria-hidden", "true");
    sizingCopy.textContent = fullText;
    wrapper.append(sizingCopy, element);
    return wrapper;
  }

  const fileText = `File ${folderNumber} / ${categories[entry.category]} / ${entry.title}`;
  const fileLine = dossierText("p", "dossier-file-line dossier-heading", "");
  const questionLine = dossierText("h2", "dossier-question dossier-heading", "");
  opening.append(reserveTitleSpace(fileLine, fileText), reserveTitleSpace(questionLine, question.text));
  const titleSteps = [
    { element: fileLine, text: fileText },
    { element: questionLine, text: question.text, pause: 260 }
  ];

  const cards = [];
  function addCard(kind, label, { text, box, source }, start, preview = false) {
    if (!text?.trim()) return null;
    const body = makeDossierWindow(root, kind, label);
    const panel = body.parentElement;
    if (box) placeDossierPanel(panel, box);
    panel.classList.add("dossier-waiting");
    const copy = dossierText("p", "", "");
    body.append(copy);
    if (source) body.append(dossierText("p", "dossier-source", source));
    if (preview) body.append(dossierText("p", "", "Title-led preview · imagery not reviewed"));
    cards.push({ panel, copy, text, start });
    return panel;
  }

  const answerPanel = addCard("answer", "Opening answer", answer, 0, entry.preview);
  const extras = [
    ...entry.notes.map((item, index) => ({ kind: "note", label: `Research note ${index + 1}`, item })),
    ...entry.reflections.map((item, index) => ({ kind: "reflection", label: `Reflection ${index + 1}`, item }))
  ].filter(({ item }) => item.text?.trim());
  extras.forEach(({ kind, label, item }, index) => {
    addCard(kind, label, item, 8000 + 4850 * index);
  });

  $("#desktop").append(root);
  if (answerPanel) {
    answerPanel.style.left = `${answer.x}%`;
    answerPanel.style.width = `${answer.width}cqw`;
    if (answer.y != null) {
      answerPanel.style.top = `${answer.y}cqw`;
    } else {
      const stageBox = root.getBoundingClientRect();
      const questionBottom = openingPanel.getBoundingClientRect().bottom;
      answerPanel.style.top = `${questionBottom - stageBox.top + stageBox.width * answer.gap / 100}px`;
    }
  }

  playDossier(root, titleSteps, cards, photos, openingPanel).catch((error) => {
    console.error(`Dossier playback failed for folder ${folderNumber}:`, error);
  });
  return root;
}

async function showCaseIntro({ caseId }) {
  const study = caseStudies.find(([id]) => id === caseId);
  if (!study) return;

  const folderNumber = String(caseId).padStart(2, "0");

  const run = ++introRun;
  await fadeCaseWindow(introWindow);
  if (run !== introRun) return;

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

  try {
    const dossier = renderDossier(folderNumber);
    panel.remove();
    introWindow = dossier;
  } catch (error) {
    if (run !== introRun) return;

    console.error(`Could not open dossier ${folderNumber}:`, error);
    panel.setAttribute("aria-label", "Dossier unavailable");
    body.replaceChildren(
      dossierText("p", "case-loading-label", "Could not open this dossier."),
      dossierText(
        "p",
        "",
        "Check this folder’s entry in script.js, then click the folder to try again."
      )
    );
  }
}

async function playCollage() {
  let collageStopped = false;

  // Clear the extra windows from the previous run before rebuilding them.
  document.querySelectorAll("[data-idle-extra]").forEach((panel) => panel.remove());
  $("#note").classList.remove("is-typing");
  const section = $(".image-window").parentElement;
  const noteWindow = $(".note-window");
  const note = $("#note");

  const artWindows = [
    { window: $(".image-window"), slot: $("#image") },
    { window: $(".detail-window"), slot: $("#detail") }
  ];

  for (let i = 0; i < 2; i += 1) {
    const windowElement = document.createElement("div");
    windowElement.dataset.idleExtra = "";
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
      note: "The Bayeux Tapestry recontextualised history.\nClick a folder to open a file and see how it too has been recontextualised."
    },
    {
      image: "images/cavalry.jpg",
      label: "Type-art study of mounted figures in the Bayeux Tapestry",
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
      note: "Irony takes on a different meaning when the next scene is stitched by someone else.\nClick a folder to open a file and see a case of recontextualisation."
    },
    {
      image: "images/harold-oath-at-bayeux.jpg",
      label: "Harold reaches between two reliquaries.",
      fit: "contain",
      linenCutoff: 0.94,
      threadCutoff: 0.22,
      origin: [24, 10],

      files: ["reliquary edge.txt", "cloak.txt", "legs.txt", "reaching gesture.txt"],
      boxes: [
        [37, 14, 8, 16],
        [49, 18, 14, 13],
        [44, 26, 17, 10],
        [38, 8, 25, 16]
      ],
      noteBox: [29, 37, 30],
      noteTitle: "oath note.txt",
      note: "The Bayeux Tapestry is a story of conquest, but what if the story was told by someone else?\nClick a folder to open a file and see how it has been recontextualised."
    },
    {
      image: "images/hastings-cavalry-and-shield-wall.jpg",
      label: "Mounted soldiers face a line of shields at Hastings.",
      fit: "contain",
      linenCutoff: 0.94,
      threadCutoff: 0.19,
      origin: [24, 10],

      files: ["left rider.txt", "outer shields.txt", "lower edge.txt", "horse and shield line.txt"],
      boxes: [
        [23, 12, 16, 20],
        [65, 10, 12, 24],
        [32, 27, 35, 9],
        [34, 8.5, 37, 21.5]
      ],
      noteBox: [42, 37, 30],
      noteTitle: "hastings note.txt",
      note: "Is a story ever just a story?\nLets see how someone else may interpret it.\n Click a folder to see what story is told by someone else."
    }
  ];

  const columns = 186;
  const rows = 48;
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
    const clamp = (value) => Math.max(0, Math.min(1, value));
    const lines = [];
    const fullToneRamp = " .,:;-+=*#%@";
    const whitePoint = scene.linenCutoff ?? 0.94;

    for (let y = 0; y < rows; y += 1) {
      let line = "";
      for (let x = 0; x < columns; x += 1) {
        const p = (y * columns + x) * 4;
        const r = data[p] / 255;
        const g = data[p + 1] / 255;
        const b = data[p + 2] / 255;
        const lightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const colourSpread = Math.max(r, g, b) - Math.min(r, g, b);
        const tone = clamp((whitePoint - lightness) / (whitePoint - 0.24));
        const thread = clamp((colourSpread - (scene.threadCutoff ?? 0.20)) / 0.30);
        const ink = clamp(Math.pow(tone, 1.3) + thread * 0.20);
        line += fullToneRamp[Math.round(ink * (fullToneRamp.length - 1))];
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

const mouseStyles = document.createElement("style");
mouseStyles.textContent = `
button.folder { appearance: none; background: transparent; border: 0;
  padding: 0; color: inherit; cursor: pointer; z-index: 4; }
button.folder:hover .folder-icon { filter: brightness(1.12); }
button.folder:focus-visible, #back-to-desktop:focus-visible {
  outline: 2px solid #854631; outline-offset: 4px; }
#back-to-desktop { position: absolute; top: 2%; right: 2%; z-index: 100;
  padding: .55em .8em; border: 1px solid #857763; border-radius: 4px;
  background: #faf6ea; color: #483c2e; cursor: pointer;
  font: max(12px, 1cqw) monospace; }
#back-to-desktop[hidden] { display: none; }
`;
document.head.append(mouseStyles);

const backButton = document.createElement("button");
backButton.type = "button";
backButton.id = "back-to-desktop";
backButton.textContent = "Back to folders · Esc";
backButton.hidden = true;
$("#desktop").append(backButton);
let returning = false;

async function returnToDesktop() {
  if (backButton.hidden || returning) return;
  returning = true;
  const run = ++introRun;
  const selected = $(".folder.is-selected");
  try {
    await Promise.all([fadeCaseWindow(introWindow), stopCollage()]);
    if (run !== introRun) return;
    selected?.classList.remove("is-selected");
    backButton.hidden = true;
    selected?.focus({ preventScroll: true });
    playCollage().catch(error => console.error("Could not restart collage:", error));
  } finally {
    returning = false;
  }
}

function goBack() {
  returnToDesktop().catch(error => console.error("Could not return to folders:", error));
}

backButton.addEventListener("click", goBack);
window.addEventListener("keydown", event => {
  if (event.key !== "Escape" || backButton.hidden) return;
  event.preventDefault();
  goBack();
});

buildFolders();


window.addEventListener("bayeux:case-selected", (event) => {
    showCaseIntro(event.detail).catch((error) => {
        console.error("Could not show case intro:", error);
    });
});

playCollage().catch((error) => {
    console.error("Could not play collage:", error);
});

