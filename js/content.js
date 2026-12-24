/*
  All site content lives here. To add a trip report or a painting,
  copy one of the entries below, change the text, and point "image"
  at a file in the images/ folder.

  The trip reports are DRAFTS mocked up from Fraser's UKC article,
  photo captions and logbook highlights. Facts (routes, grades, dates,
  partners) come from UKC; the connecting prose is placeholder for
  Fraser to rewrite in his own words.
  Photos in images/fraser/ are his; images/climbing/ and
  images/paintings/ are stock placeholders.
*/

const SITE = {
  name: "Fraser McKechnie",
  tagline: "Climbing trips and paintings",
  intro: "Glasgow-based climber. I started out bouldering under the basalt at Dumbarton Rock and now spend as much time as I can on Scottish sea cliffs, mountain crags and Chamonix granite.",
  heroImage: "images/fraser/gogarth-dream-of-white-horses.jpg",
  heroCaption: "Oscar Sandeman on A Dream of White Horses, Gogarth",
  aboutImage: "images/fraser/fraser-leading.jpg",
  about: [
    "My brother Jack got me into climbing on a bouldering trip to St Bees Head in 2019, wearing a pair of rental shoes he had 'borrowed' from our local wall. For the next few years I was a boulderer, mostly at Dumbarton Rock and the crags around Glasgow.",
    "Joining the Glasgow University Mountaineering Club changed that. A first VS at Cummingston led to a summer of trad around the Highlands, the Hebrides and North Wales, and then to Chamonix, where I've now spent two summers climbing alpine rock."
  ],
  paintingsBy: "Paintings by Fraser McKechnie.",
  email: "hello@example.com",
  instagram: "https://www.instagram.com/frasermckechnie/",
  ukc: "https://www.ukclimbing.com/user/profile.php?id=317523",
  year: new Date().getFullYear()
};

const TRIPS = [
  {
    id: "trigger-happy",
    title: "Savage pockets: an autumn of bouldering in Argyll",
    when: "September 2025",
    where: "Kennedy Boulder, Argyll",
    image: "images/fraser/kennedy-trigger-happy.jpg",
    excerpt: "Back from the Alps with fingers that had forgotten how to crimp, I went looking for a project close to home and found Trigger Happy, f7B.",
    body: [
      "<p>After a summer of cracks and slab, my fingers had forgotten how to pull on small holds. The cure was a return to bouldering, and Trigger Happy (f7B) at the Kennedy Boulder became the autumn project.</p>",
      { image: "images/fraser/kennedy-trigger-happy.jpg", caption: "Savage pockets on Trigger Happy (f7B), 21 September 2025." },
      "<p>The pockets are sharp and the moves between them are big. It went on 21 September, on a cool, dry day after a few sessions spent working out the feet.</p>",
      "<p>Since then I've kept the bouldering going, with ticks of Malky Schmalky and the Bust My Chops right-hand low start, both f7C.</p>"
    ]
  },
  {
    id: "swiss-route",
    title: "Second summer in Chamonix: the Swiss Route on the Grand Capucin",
    when: "July 2025",
    where: "Mont Blanc du Tacul, Chamonix",
    image: "images/fraser/swiss-route-grand-capucin.jpg",
    excerpt: "A year after my first alpine trip I was back on the Vallée Blanche, this time for one of the great granite lines of the massif: the Swiss Route, TD+ 6b+.",
    body: [
      "<p>A year after my first alpine trip I was back in Chamonix with a longer list and a bit more confidence. Top of it was the Swiss Route (TD+ 6b+), a line of orange granite cracks high above the glacier below Mont Blanc du Tacul.</p>",
      { image: "images/fraser/swiss-route-grand-capucin.jpg", caption: "Lucas Ameixenda Capeans following up the thin finger crack, 29 July 2025." },
      "<p>I climbed it with Lucas on 29 July. The crux pitches follow a thin finger crack with the glacier a very long way below, and the rope coils piled up on every stance.</p>",
      "<p><em>Draft: add the approach, the descent and how the day went.</em></p>"
    ]
  },
  {
    id: "first-alpine-season",
    title: "First steps in the Alps: Brévent, the Cosmiques and the Contamine Route",
    when: "July 2024",
    where: "Chamonix, France",
    image: "images/climbing/hero.jpg",
    excerpt: "Thirty sleepless hours of travel, a night on the floor of Bergamo airport, and then the walk down the Midi ridge for the first time. It felt like the culmination of everything I had done in the mountains so far.",
    source: "https://www.ukclimbing.com/articles/page.php?id=16152",
    body: [
      "<p>The Glasgow University Mountaineering Club's annual Alps trip was to Chamonix, and I had spent a month getting ready: reading Rébuffat's <em>100 Finest Routes</em> over breakfast, quizzing anyone in Glasgow who had ever climbed in the Alps, and practising alpine coils in front of a mirror.</p>",
      "<p>After a night on the floor of Bergamo airport and thirty hours without proper sleep, I arrived at the Argentière campsite with a stiff neck from looking up at the peaks.</p>",
      "<h3>Le Brévent</h3>",
      "<p>The first day was a sociable one: the classic <strong>Frison-Roche</strong> (TD- 6a) at Le Brévent with Freya, Katie and Lucas.</p>",
      "<h3>Arête des Cosmiques</h3>",
      "<p>Like everyone on their first trip, I wanted to do the Cosmiques. Walking down the Midi ridge onto the Vallée Blanche for the first time is something I doubt I'll ever forget. At 19, I was doing something my 17-year-old self thought was impossible. The last ladder up to the lift station felt like a rite of passage.</p>",
      { image: "images/climbing/summit.jpg", caption: "Stock photo, to be replaced with one from the trip." },
      "<h3>Contamine Route, Pointe Lachenal</h3>",
      "<p>Later in the week I teamed up with Sam Pigden for a proper rock route: the <strong>Contamine Route</strong> (TD 6a+) on Pointe Lachenal, 260 metres of connected crack systems high above the glacier. Every lead felt better than the last, and at the top of the crux pitch I looked down at a sea of straight cracks and knew this was the climbing I wanted to do.</p>",
      "<p>It's still my favourite climbing day.</p>"
    ]
  },
  {
    id: "three-weeks-one-rope",
    title: "Three weeks, one rope: Skye, Reiff and Gogarth",
    when: "May to June 2024",
    where: "Highlands, Outer Hebrides and North Wales",
    image: "images/fraser/skye-integrity.jpg",
    excerpt: "Three weeks of camping and climbing with Oscar, eating lunch on belay ledges on the Cioch and abseiling into sea cliffs, and only telling my parents about the routes afterwards.",
    source: "https://www.ukclimbing.com/articles/page.php?id=16152",
    body: [
      "<p>When the university year finished, Oscar Sandeman and I set off for three weeks of camping and climbing around the Highlands, the Outer Hebrides and North Wales. It was some of the best climbing I've done.</p>",
      "<h3>Skye: Integrity, Sron na Ciche</h3>",
      { image: "images/fraser/skye-integrity.jpg", caption: "Oscar high up on the second pitch of Integrity (VS 4b), 25 May 2024." },
      "<p>On Skye we climbed <strong>Integrity</strong> (VS 4b) on the Cioch, eating lunch on small belay ledges with the Coire Lagan far below.</p>",
      "<h3>Reiff: The Executioner</h3>",
      { image: "images/fraser/reiff-executioner.jpg", caption: "Controlling the pump on the final moves of The Executioner (E2 5b), 3 June 2024." },
      "<p>At Reiff, on An Stiùir, <strong>The Executioner</strong> (E2 5b) was a test of keeping the pump under control right to the top.</p>",
      "<h3>Gogarth: A Dream of White Horses</h3>",
      { image: "images/fraser/gogarth-dream-of-white-horses.jpg", caption: "Sorting ropes above the swell on A Dream of White Horses (HVS 4c), 8 June 2024." },
      "<p>The trip finished on 8 June at Gogarth with <strong>A Dream of White Horses</strong> (HVS 4c). I led the traverse pitch with the swell breaking eighty metres below. My parents got the videos only once we were back on solid ground.</p>"
    ]
  },
  {
    id: "flying-groove",
    title: "Flying Groove: the day I switched to trad",
    when: "February 2024",
    where: "Cummingston, Moray Coast",
    image: "images/climbing/sea.jpg",
    excerpt: "The week before the university championships, the club drove to the only dry crag on the Moray coast. I tied in for my first VS and came down a trad climber.",
    source: "https://www.ukclimbing.com/articles/page.php?id=16152",
    body: [
      "<p>I joined the Glasgow University Mountaineering Club to compete at the British University Championships. The week before, staying in Kingussie Village Hall, a few of us went trad climbing instead.</p>",
      "<p>We drove for over an hour to Cummingston, which seemed to be the only dry crag on the Moray coast that weekend. I picked <strong>Flying Groove</strong> (VS), a steep, juggy line up the side of a small sea stack, and placed gear in every crack I could find.</p>",
      "<p>At the top I was out of breath and stunned. It felt as good as any hard boulder I had done, and from that day on trad was what I wanted to do.</p>"
    ]
  },
  {
    id: "islay-boulder-hunting",
    title: "Boulder hunting on Islay",
    when: "July 2021",
    where: "Sanaigmore, Islay",
    image: "images/fraser/islay-bouldering.jpg",
    excerpt: "A summer trip to Islay with Jack, a crash pad and no guidebook: exploring the boulders at Sanaigmore.",
    body: [
      "<p>Back in my bouldering days, Jack and I took the pads to Islay to see what we could find at Sanaigmore.</p>",
      { image: "images/fraser/islay-bouldering.jpg", caption: "Jack on Digital Desert (f6A), 26 July 2021." },
      "<p><em>Draft: add the rest of the trip.</em></p>"
    ]
  }
];

const PAINTINGS = [
  { image: "images/paintings/p01.jpg", title: "River below the peaks", medium: "Oil on canvas", year: 2026 },
  { image: "images/paintings/p02.jpg", title: "Evening over the range", medium: "Oil on canvas", year: 2026 },
  { image: "images/paintings/p03.jpg", title: "Storm on the summit", medium: "Oil on board", year: 2025 },
  { image: "images/paintings/p04.jpg", title: "Lake study", medium: "Watercolour", year: 2025 },
  { image: "images/paintings/p05.jpg", title: "Winter pines", medium: "Oil on canvas", year: 2025 },
  { image: "images/paintings/p06.jpg", title: "Still water at sunset", medium: "Oil on canvas", year: 2025 },
  { image: "images/paintings/p07.jpg", title: "Mist and falling water", medium: "Oil on canvas", year: 2024 },
  { image: "images/paintings/p08.jpg", title: "The far lake", medium: "Oil on canvas", year: 2024 },
  { image: "images/paintings/p09.jpg", title: "Peaks under cloud", medium: "Oil on board", year: 2024 },
  { image: "images/paintings/p10.jpg", title: "Rolling hills", medium: "Acrylic on canvas", year: 2024 },
  { image: "images/paintings/p11.jpg", title: "Resting by the river", medium: "Oil on canvas", year: 2023 },
  { image: "images/paintings/p12.jpg", title: "Trees and rock", medium: "Oil on canvas", year: 2023 }
];
