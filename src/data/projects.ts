// All projects, in the order the site lists them. The "next project" link follows this order and wraps around.
// Image names are files in public/assets/; "-800" variants are expected next to every .webp for srcset.
// To add a project: add an entry here (first image = hero, updated = today, description = one sentence for Google),
// add its images to public/assets/, done —
// the project page, projects grid, ItemList, breadcrumbs and sitemap all come from this list.

export type Status = 'Idea' | 'In Progress' | 'Construction' | 'Complete';

export interface Project {
  slug: string;
  /** Last substantive change (sitemap <lastmod>). */
  updated: string;
  /** Lowercase display title, e.g. 'kv house'. */
  title: string;
  /** '<Category> — <Region>' line above the title; the region also goes into the page <title>. */
  eyebrow: string;
  type: 'Private Houses' | 'Residential' | 'Offices' | 'Hospitality';
  status: Status;
  year: string;
  size: string;
  plot?: string;
  /** Full location on the project page. */
  location: string;
  /** Short location on the projects grid. Defaults to location without ', Israel'. */
  place?: string;
  client: string;
  /** Meta description (Google, og:description, CreativeWork): one complete sentence, 120–155 characters. */
  description: string;
  para1: string;
  para2: string;
  para3: string;
  hero: string;
  gallery: string[];
  credits: { team: string; collaborators: string; render: string };
  /** false = photography not ready; the page shows a placeholder instead of the case study. */
  full?: boolean;
  /** Longer case study: extra sections under the background text (lead building projects). */
  more?: { heading: string; paras: string[] }[];
  /** Questions & answers shown on the page and as FAQPage JSON-LD. */
  faq?: { q: string; a: string }[];
  /** Related service pages (slugs in services.ts). */
  services?: string[];
}

export const projects: Project[] = [
  {
    slug: "rm-house",
    updated: "2026-12-02",
    title: "rm house",
    eyebrow: "Private Houses — Tiberias",
    type: "Private Houses",
    status: "In Progress",
    year: "2026",
    size: "450 m²",
    plot: "2,500 m²",
    location: "Tiberias, Israel",
    client: "Private",
    description: "A clifftop home in Tiberias facing the Sea of Galilee: clean, quiet volumes that draw the water inside and frame the landscape. By Bellish Architects.",
    para1: "Set on a cliff above Tiberias, this private home looks out across the full breadth of the Sea of Galilee. The plot falls away toward the water, and the view — the lake, the hills of its far shore, the light shifting across the day — became the true subject of the house.",
    para2: "From the street the house presents a calm, almost closed face: pale plastered volumes, a rhythm of vertical fins and a recessed entrance wrapped in dark stone. Past the threshold it opens completely — full-height glass walls, a deep shaded terrace and an infinity pool that carries the eye straight out to the water, bringing the sea into the house.",
    para3: "The architecture is deliberately clean and restrained. White plaster, exposed concrete, natural stone and slatted shutters that fold open along the upper floor keep the palette quiet, so the house serves as a backdrop — leaving the landscape, the water and the sky to take the lead.",
    hero: "rm-house-hero.webp",
    gallery: ["rm-house-01.webp", "rm-house-02.webp", "rm-house-03.webp", "rm-house-04.webp", "rm-house-05.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "—", render: "In-house" },
  },
  {
    slug: "tel-hai-3",
    updated: "2026-12-05",
    title: "tel hai 3",
    eyebrow: "Residential — Tiberias",
    type: "Residential",
    status: "In Progress",
    year: "2026",
    size: "2,400 m²",
    plot: "900 m²",
    location: "Tiberias, Israel",
    client: "Private",
    description: "An 18-apartment building in Tiberias beside a listed historic house, keeping old and new distinct as it leans gently over it. By Bellish Architects.",
    para1: "On Tel Hai Street in Tiberias, a new residential building of 18 apartments takes shape alongside a historic house designated for preservation. Rather than imitating the old structure or overwhelming it, the design lets both periods stand side by side — each one legible on its own terms.",
    para2: "The project draws a clear line between old and new. The conserved house keeps its original character intact, while the new volume rises above it and leans gently over the historic building — a gesture that shelters and frames it rather than competing with it.",
    para3: "The new facades are calm and layered: light stone-toned cladding, vertical timber shutters and deep balconies planted with greenery soften the mass and open the apartments toward the city and the Sea of Galilee, while a set-back roof floor completes the composition against the sky.",
    hero: "tel-hai-3-hero.webp",
    gallery: ["tel-hai-3-01.webp", "tel-hai-3-02.webp"],
    credits: { team: "Tomer Bellish, Yarden Ben Hamo", collaborators: "—", render: "PB3DVIS" },
    // DRAFT 2026-12-05: longer case study. Facts only from the existing page text above.
    // TODO(owner): number of floors, apartment mix, parking, planning stage, and what the historic house is
    // (its period / use, and whether it becomes part of the project).
    more: [
      {
        heading: "A residential building in Tiberias beside a preserved house",
        paras: [
          "Tel Hai 3 is a new residential building of 18 apartments on Tel Hai Street in Tiberias, with a built area of 2,400 m² on a 900 m² plot, designed for a private client. Alongside it stands a historic house designated for preservation, and the whole design follows from that neighbour.",
          "A new building next to a listed one can imitate it, or ignore it. Tel Hai 3 does neither. The conserved house keeps its original character intact, and the new building is clearly of its own time — so that the city reads both periods side by side.",
        ],
      },
      {
        heading: "Sheltering the old house",
        paras: [
          "The new volume rises above the historic house and leans gently over it. The overhang is meant as a gesture of care: it shelters and frames the old house instead of competing with it. Light stone-toned cladding, vertical timber shutters and deep planted balconies keep the new building calm and layered, while the apartments open toward the city and the Sea of Galilee.",
          "Tel Hai 3 is designed by Tomer Bellish and Yarden Ben Hamo of Bellish Architects, with renders by PB3DVIS. The project is in progress.",
        ],
      },
      {
        heading: "Designed in Tiberias",
        paras: [
          "Bellish Architects is an architecture and urban-planning studio founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, with its main office in Kidmat HaGalil, Tiberias, and a second office on the Tel Aviv border. In the same city the studio is designing Wingate 10, two residential buildings with 53 apartments, and G Hotel, a boutique hotel inside a historic building. Building next to the city’s older fabric, rather than replacing it, is a recurring theme in this work.",
        ],
      },
    ],
    faq: [
      { q: "Who is the architect of Tel Hai 3?", a: "Bellish Architects, Tiberias. The design team is Tomer Bellish and Yarden Ben Hamo." },
      { q: "How many apartments are in Tel Hai 3?", a: "18 apartments, in a building of 2,400 m² on a 900 m² plot on Tel Hai Street, Tiberias." },
      { q: "What happens to the historic house?", a: "The historic house is designated for preservation and keeps its original character. The new building stands beside it and leans gently over it, keeping old and new distinct." },
      { q: "What stage is the project at?", a: "The project is in progress (2026)." },
    ],
    services: ["residential-buildings", "urban-renewal"],
  },
  {
    slug: "b-house",
    updated: "2026-07-08",
    title: "b house",
    eyebrow: "Private Houses — Kefar Tavor",
    type: "Private Houses",
    status: "Construction",
    year: "2025",
    size: "500 m²",
    plot: "1,200 m²",
    location: "Kefar Tavor, Israel",
    client: "Private",
    description: "A one-level family compound in Kefar Tavor facing Mount Tabor: two connected homes, a reflecting pool and wide glass walls. By Bellish Architects.",
    para1: "Set in the serene landscape of Kefar Tavor, overlooking the iconic silhouette of Mount Tabor, this one-level residential compound was designed as a harmonious retreat for a family across generations.",
    para2: "The project comprises two distinct yet connected homes — one for the parents, the other for their son — thoughtfully arranged to foster closeness while preserving privacy. A tranquil reflecting pool welcomes visitors at the entrance, leading into a flowing interior that opens toward the surrounding landscape.",
    para3: "The design balances modern clarity with subtle classical elements: custom mashrabiya screens, expansive glass walls, and soft transitions between indoors and out — a residence that captures both the calm of its rural setting and the enduring bonds of family.",
    hero: "b-house-hero-1920.webp",
    gallery: ["b-house-01.webp", "b-house-02.webp", "b-house-03.webp", "b-house-04.webp", "b-house-05.webp", "b-house-06.webp", "b-house-07.webp", "b-house-08.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "Nitzan Horovitz Interior Design · Mohr-Avidan Landscape Architects", render: "PB3DVIS" },
  },
  {
    slug: "wingate-10",
    updated: "2026-12-05",
    title: "wingate 10",
    eyebrow: "Residential — Tiberias",
    type: "Residential",
    status: "In Progress",
    year: "2025",
    size: "8,500 m²",
    plot: "2,000 m²",
    location: "Tiberias, Israel",
    client: "Private",
    description: "Two luxury residential buildings with 53 apartments in central Tiberias, rising on a family plot rich with memory. A new landmark by Bellish Architects.",
    para1: "In the heart of Tiberias' central residential district, a new development is set to redefine the city's urban skyline. Comprising two luxury buildings with 53 residential units, the project rises on a plot long occupied by the family home of the developer's parents — a site rich with memory, now reimagined for the future.",
    para2: "Designed to become a local landmark, the buildings introduce a new standard of refinement to the area, marked by clean lines, high-end materiality, and a quiet architectural confidence. Each structure is shaped not only by function, but by a deep respect for context — a place where personal heritage meets contemporary living.",
    para3: "The project explores two distinct design alternatives, both rooted in the same ambition: to create buildings that do more than house residents — they anchor a new narrative for the city around them.",
    hero: "lili-house-hero-1920.webp",
    gallery: ["lili-house-01-1920.webp", "lili-house-02.webp", "lili-house-03.webp", "lili-house-04.webp", "lili-house-05.webp", "lili-house-06.webp", "lili-house-07.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti, Mor Avitan", collaborators: "—", render: "PB3DVIS" },
    // DRAFT 2026-12-05: longer case study. Facts only from the existing page text above.
    // TODO(owner): number of floors, apartment mix (sizes / rooms), parking, street address, planning stage
    // (zoning / permit / tender?), and which of the two design alternatives the renders show.
    more: [
      {
        heading: "Residential buildings in central Tiberias: the brief",
        paras: [
          "Wingate 10 is a residential development of two buildings and 53 apartments on a 2,000 m² plot in the central residential district of Tiberias, with a total built area of 8,500 m². The client is a private developer, and the plot carries personal history: for many years it was the family home of the developer’s parents.",
          "Replacing a single family home with 53 apartments is a major change of scale for a central street. The scheme divides the programme between two buildings and gives them a restrained architecture of clean lines and high-end materials — buildings meant to become a local landmark while respecting the neighbourhood around them.",
        ],
      },
      {
        heading: "Two design alternatives",
        paras: [
          "The studio developed two distinct design alternatives for the site. Both start from the same ambition: buildings that do more than house residents, and that anchor a new chapter for the street and the city around them. The project is in progress.",
          "Wingate 10 is designed by Tomer Bellish, Efrat Yakuti and Mor Avitan of Bellish Architects, an architecture and urban-planning studio based in Tiberias, with renders by PB3DVIS.",
        ],
      },
      {
        heading: "Designed in Tiberias",
        paras: [
          "Bellish Architects is an architecture and urban-planning studio founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, with its main office in Kidmat HaGalil, Tiberias, and a second office on the Tel Aviv border. Alongside Wingate 10, the studio is designing Tel Hai 3 in the city, an 18-apartment building beside a preserved historic house. Both reflect the studio’s focus on residential buildings for developers in Tiberias, the Galilee and northern Israel.",
        ],
      },
    ],
    faq: [
      { q: "Who is the architect of Wingate 10?", a: "Bellish Architects, Tiberias. The design team is Tomer Bellish, Efrat Yakuti and Mor Avitan." },
      { q: "How many apartments are in Wingate 10?", a: "53 apartments, in two residential buildings with a total built area of 8,500 m² on a 2,000 m² plot." },
      { q: "Where is Wingate 10?", a: "In the central residential district of Tiberias, Israel, on a plot that was long the family home of the developer’s parents." },
      { q: "What stage is the project at?", a: "The project is in progress. Bellish Architects developed two design alternatives for the site." },
    ],
    services: ["residential-buildings", "urban-renewal"],
  },
  {
    slug: "inside-out-house",
    updated: "2026-07-08",
    title: "inside/out house",
    eyebrow: "Private Houses — Sea of Galilee",
    type: "Private Houses",
    status: "In Progress",
    year: "2026",
    size: "350 m²",
    plot: "750 m²",
    location: "Sea of Galilee, Israel",
    client: "Private",
    description: "A private residence on the shores of the Sea of Galilee, designed as a dialogue between architecture, landscape and water. By Bellish Architects.",
    para1: "Set on a generous plot along the shores of the Sea of Galilee, this private residence was designed as a quiet dialogue between architecture, landscape, and water.",
    para2: "The house opens itself toward the surrounding nature, creating a continuous relationship between interior and exterior, built space and open view. Large openings, shaded outdoor areas, and transitional spaces blur the boundary between inside and outside, allowing the changing light, breeze, and horizon to become part of the daily living experience. At the heart of the project is a sense of openness — not only through expansive views, but through spaces that exist in between: covered terraces, open living areas, and moments of pause that connect the home to the landscape around it.",
    para3: "An infinity pool extends the architectural line toward the Sea of Galilee, reflecting the sky and amplifying the feeling of calm, depth, and endless horizon. The result is a private home that feels both grounded and open — a refined living environment shaped by nature, view, and the timeless presence of the lake.",
    hero: "insideout-hero-1920.webp",
    gallery: ["insideout-01.webp", "insideout-02.webp", "insideout-03.webp", "insideout-04.webp", "insideout-05.webp", "insideout-06.webp", "insideout-07.webp", "insideout-08.webp", "insideout-09.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti, Mor Avitan", collaborators: "—", render: "PB3DVIS" },
  },
  {
    slug: "g-hotel",
    updated: "2026-12-05",
    title: "g hotel",
    eyebrow: "Hospitality — Tiberias",
    type: "Hospitality",
    status: "Idea",
    year: "2025",
    size: "2,700 m²",
    plot: "800 m²",
    location: "Tiberias, Israel",
    client: "Private",
    description: "A 40-room boutique hotel inside one of Tiberias' most historic buildings, where heritage meets contemporary hospitality. By Bellish Architects.",
    para1: "Set within one of Tiberias' most historic buildings, this boutique hotel reimagines heritage as hospitality. Located in a prime urban setting, the project transforms a preserved architectural gem into a refined and intimate hospitality experience — where past and present meet with quiet elegance.",
    para2: "The hotel includes 40 rooms in a variety of sizes and layouts, offering guests a range of tailored experiences — from compact urban retreats to expansive suites that reflect the character of the original structure. The design preserves the spirit of the building while introducing contemporary interventions through a curated palette of local stone, natural textures, and custom detailing.",
    para3: "More than a hotel, the project offers a narrative: of Tiberias as a city with layers, depth, and timeless appeal — now revealed through architecture that invites guests to experience history from the inside out.",
    hero: "g-hotel-hero-1920.webp",
    gallery: ["g-hotel-01.webp", "g-hotel-02.webp", "g-hotel-03.webp", "g-hotel-04.webp", "g-hotel-05.webp", "g-hotel-06.webp", "g-hotel-07.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti, Yarden Ben Hamo", collaborators: "—", render: "PB3DVIS" },
    // DRAFT 2026-12-05: longer case study. Facts only from the existing page text above.
    // TODO(owner): which building it is (name / period / street) if it can be published, its preservation status,
    // the public spaces (restaurant, spa, roof?), and the planning stage beyond "Idea".
    more: [
      {
        heading: "A boutique hotel in a historic building in Tiberias",
        paras: [
          "G Hotel is a boutique hotel of 40 rooms planned inside one of the most historic buildings in Tiberias, in a prime urban setting. The project has a built area of 2,700 m² on an 800 m² plot and is designed for a private client. It is at the idea stage.",
          "The brief turns a preserved building into a hotel without losing what makes it special. The design keeps the spirit of the original structure and adds contemporary interventions — local stone, natural textures and custom detailing — so that guests experience the building’s history from the inside.",
        ],
      },
      {
        heading: "Rooms of many sizes",
        paras: [
          "The 40 rooms come in a variety of sizes and layouts, from compact urban rooms to expansive suites that follow the character of the historic building. The variety gives guests a range of tailored experiences rather than a single repeated room type.",
          "G Hotel is designed by Tomer Bellish, Efrat Yakuti and Yarden Ben Hamo of Bellish Architects, with renders by PB3DVIS.",
        ],
      },
      {
        heading: "Designed in Tiberias",
        paras: [
          "Bellish Architects is an architecture and urban-planning studio founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, with its main office in Kidmat HaGalil, Tiberias, and a second office on the Tel Aviv border. In the same city the studio is designing Tel Hai 3, an 18-apartment building beside a house designated for preservation — another project where a new design respects a historic building instead of imitating or overwhelming it.",
        ],
      },
    ],
    faq: [
      { q: "Who is the architect of G Hotel?", a: "Bellish Architects, Tiberias. The design team is Tomer Bellish, Efrat Yakuti and Yarden Ben Hamo." },
      { q: "How many rooms does G Hotel have?", a: "40 rooms in a variety of sizes and layouts, from compact rooms to expansive suites, in a building of 2,700 m²." },
      { q: "Where is G Hotel?", a: "Inside one of the most historic buildings in Tiberias, Israel, in a prime urban setting." },
      { q: "How large is the hotel?", a: "G Hotel has a built area of 2,700 m² on an 800 m² plot, with 40 rooms of different sizes and layouts." },
      { q: "What stage is the project at?", a: "The project is at the idea (concept) stage." },
    ],
    services: ["hospitality", "urban-renewal"],
  },
  {
    slug: "p-office",
    updated: "2026-12-05",
    title: "p office",
    eyebrow: "Commercial — Tiberias",
    type: "Offices",
    status: "In Progress",
    year: "2023",
    size: "1,100 m²",
    plot: "900 m²",
    location: "Alhadif St, Tiberias",
    place: "Tiberias",
    client: "Private",
    description: "A new commercial and office building on Alhadif Street, Tiberias: shops at street level and flexible offices above. By Bellish Architects.",
    para1: "Located along the main urban axis of Tiberias, this new commercial and office building on Alhadif Street was designed to revitalize the city's historic center and support its evolving economic landscape.",
    para2: "An open and inviting ground floor dedicated to retail encourages pedestrian movement and strengthens the connection between the public realm and the interior. The upper levels house flexible, well-lit office spaces tailored to the contemporary work environment of a city in renewal.",
    para3: "Architecturally, the project balances clean, modern lines with locally inspired materials — a contemporary expression that respects the surrounding fabric while signaling progress and transformation.",
    hero: "p-office-hero-1920.webp",
    gallery: ["p-office-01.webp", "p-office-02.webp", "p-office-03.webp", "p-office-04.webp", "p-office-05.webp", "p-office-06.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "—", render: "PB3DVIS" },
    // DRAFT 2026-12-05: longer case study. Facts only from the existing page text above.
    // TODO(owner): number of floors, how the 1,100 m² splits between retail and offices, parking, planning stage.
    more: [
      {
        heading: "A mixed-use building in Tiberias: retail and offices",
        paras: [
          "P Office is a new commercial and office building on Alhadif Street, along the main urban axis of Tiberias. It has a built area of 1,100 m² on a 900 m² plot, for a private client. The building combines two uses: retail at street level and offices on the upper floors.",
          "The ground floor is open and dedicated to shops. Its role is as much urban as commercial — by inviting people in from the pavement, it encourages pedestrian movement along the street and strengthens the connection between the public realm and the building, as part of the renewal of the city’s historic centre.",
        ],
      },
      {
        heading: "Offices for a city in renewal",
        paras: [
          "Above the shops, the upper levels hold flexible, well-lit office spaces designed for a contemporary way of working. Clean, modern lines and locally inspired materials give the building a presence of its own while respecting the surrounding urban fabric.",
          "P Office is designed by Tomer Bellish and Efrat Yakuti of Bellish Architects, with renders by PB3DVIS. The project dates from 2023 and is in progress.",
        ],
      },
      {
        heading: "Designed in Tiberias",
        paras: [
          "Bellish Architects is an architecture and urban-planning studio founded in 2020 by architect Tomer Bellish and urban planner Jenine Bellish, with its main office in Kidmat HaGalil, Tiberias, and a second office on the Tel Aviv border. P Office is one of several projects the studio is designing in the centre of Tiberias, alongside the residential buildings of Wingate 10 and Tel Hai 3 and the G Hotel boutique hotel — work for developers and property owners in a city that is renewing its historic core.",
        ],
      },
    ],
    faq: [
      { q: "Who is the architect of P Office?", a: "Bellish Architects, Tiberias. The design team is Tomer Bellish and Efrat Yakuti." },
      { q: "What is P Office?", a: "A new mixed-use building of 1,100 m² on Alhadif Street, Tiberias: retail on the ground floor and flexible offices on the upper levels." },
      { q: "Why an open retail ground floor?", a: "To encourage pedestrian movement and strengthen the link between the street and the building, supporting the revitalisation of Tiberias’ historic centre." },
      { q: "Where is P Office?", a: "On Alhadif Street, along the main urban axis of Tiberias, Israel, in the city’s historic centre." },
      { q: "What stage is the project at?", a: "The project is in progress." },
    ],
    services: ["mixed-use-offices", "urban-renewal"],
  },
  {
    slug: "the-concrete-box",
    updated: "2026-07-08",
    title: "the concrete box",
    eyebrow: "Private Houses — Ramat HaSharon",
    type: "Private Houses",
    status: "In Progress",
    year: "2026",
    size: "330 m²",
    plot: "330 m²",
    location: "Ramat HaSharon, Israel",
    client: "Private",
    description: "An exposed-concrete home on a compact 330 m² plot in Ramat HaSharon, where precision turns limitation into strength. By Bellish Architects.",
    para1: "Set on a compact 330 sqm semi-detached plot, this residence explores how architectural precision can transform limitation into strength.",
    para2: "Conceived as a monolithic home built entirely in exposed concrete, the project embraces material honesty, clean proportions, and a restrained architectural language. Within a narrow and challenging site, every line, opening, and transition was carefully considered to create a sense of depth, privacy, and calm.",
    para3: "The exposed concrete becomes more than a material — it defines the atmosphere of the house: raw yet refined, powerful yet quiet, sculptural yet deeply functional. The result is a compact home with a strong architectural presence, where simplicity, texture, and precision come together to create a timeless living experience.",
    hero: "concrete-box-01.webp",
    gallery: ["concrete-box-02.webp", "concrete-box-hero-1920.webp", "concrete-box-03.webp", "concrete-box-04.webp", "concrete-box-05.webp", "concrete-box-06.webp", "concrete-box-07.webp"],
    credits: { team: "Tomer Bellish, Hadar Hatav, Mor Avitan", collaborators: "—", render: "PB3DVIS" },
  },
  {
    slug: "pg-house",
    updated: "2026-07-08",
    title: "pg house",
    eyebrow: "Private Houses — Poriya",
    type: "Private Houses",
    status: "Construction",
    year: "2023",
    size: "230 m²",
    plot: "750 m²",
    location: "Poriya, Israel",
    client: "Private",
    description: "A home in the hills of Poriya for a young couple who love hosting, built around an active central courtyard. By Bellish Architects.",
    para1: "In the blooming hills of Poriya, this home was designed for a young couple at the beginning of their journey — a couple with a passion for hosting, open spaces, and a lifestyle that blends natural tranquility with social energy.",
    para2: "Set on a plot overlooking the Yavne'el ridge, the house unfolds around an active central courtyard, envisioned as the heart of daily life and social gatherings. The kitchen, dining area, and living room merge into one continuous space that flows seamlessly into the outdoors.",
    para3: "The design embraces clean lines, warm materials, and natural textures — a minimalist yet welcoming aesthetic that honors the simplicity of beginnings while leaving room for future growth.",
    hero: "pg-house-hero.webp",
    gallery: ["pg-house-01.webp", "pg-house-02.webp", "pg-house-03.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "—", render: "PB3DVIS" },
  },
  {
    slug: "h-house",
    updated: "2026-07-08",
    title: "h house",
    eyebrow: "Private Houses — Jordan Valley",
    type: "Private Houses",
    status: "Complete",
    year: "2024",
    size: "240 m²",
    plot: "500 m²",
    location: "Ashdot Yaakov, Israel",
    client: "Private",
    description: "A family home on the edge of Kibbutz Ashdot Yaakov in the Jordan Valley, open to the fields and built of local materials. By Bellish Architects.",
    para1: "Set against the wide, open landscape of the Jordan Valley, on the edge of Kibbutz Ashdot Yaakov, this home was designed for a family seeking the calm of rural life — in a house that reflects modern values, openness, and thoughtful living.",
    para2: "Rather than standing apart, the home integrates gently into its surroundings, becoming a natural extension of the local fabric. Large openings frame views of the valley's fields, drawing nature inward and creating a seamless connection between kibbutz life and contemporary private living.",
    para3: "The design is defined by clean, simple lines and natural local materials, with a careful spatial arrangement that balances public and private zones — supporting daily family life while allowing space for privacy, reflection, and effortless hospitality.",
    hero: "h-house-hero-1920.webp",
    gallery: ["h-house-01.webp", "h-house-02.webp", "h-house-03.webp", "h-house-04.webp", "h-house-05.webp", "h-house-06.webp", "h-house-07.webp", "h-house-08.webp", "h-house-09.webp", "h-house-10.webp", "h-house-11.webp", "h-house-12.webp", "h-house-13.webp", "h-house-14.webp", "h-house-15.webp", "h-house-16.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "Meytal Cohen Interior Design", render: "PB3DVIS" },
  },
  {
    slug: "kv-house",
    updated: "2026-11-09",
    title: "kv house",
    eyebrow: "Private Houses — Sea of Galilee",
    type: "Private Houses",
    status: "Complete",
    year: "2022",
    size: "270 m²",
    plot: "750 m²",
    location: "Sea of Galilee, Israel",
    client: "Private",
    description: "A private retreat among the palms of Kinneret Moshava, with suite-like rooms and a social core open to the Sea of Galilee. By Bellish Architects.",
    para1: "Nestled among palm trees and the tranquil atmosphere of Kinneret Moshava, this private home was designed as a luxurious retreat — a place to slow down, breathe deeply, and savor the moment.",
    para2: "Each room in the house functions as a self-contained suite, offering privacy, comfort, and a sense of escape from the everyday. At its heart lies a vibrant and expansive communal space — the social core of the home — opening out to the landscape through large glass facades that blur the boundary between indoors and out, bringing the Kinneret into the living experience.",
    para3: "The architectural language emphasizes a complete sense of presence: seamless flooring, natural materials, and soft daylight guiding the space throughout the day — balancing intimate moments with open freedom, and understated luxury with effortless hospitality.",
    hero: "kv-house-hero-1920.webp",
    gallery: ["kv-house-01.webp", "kv-house-02.webp", "kv-house-03.webp", "kv-house-04.webp"],
    credits: { team: "Tomer Bellish, Efrat Yakuti", collaborators: "Adi Rubin Interior Design", render: "PB3DVIS" },
  },
  {
    slug: "ak-house",
    updated: "2026-11-09",
    title: "ak house",
    eyebrow: "Private Houses — Poriya",
    type: "Private Houses",
    status: "In Progress",
    year: "2026",
    size: "240 m²",
    plot: "600 m²",
    location: "Poriya, Israel",
    client: "Private",
    description: "A hillside home in Poriya that steps down toward the Sea of Galilee, shaded by two interlocking pergolas. By Bellish Architects.",
    para1: "On the slopes of the Poriya ridge, this home was designed for a young family drawn to the quiet of the hillside and the openness of the view. The plot falls steeply toward the Sea of Galilee, and its demanding topography became the starting point of the design rather than an obstacle to be flattened away.",
    para2: "The house steps with the land, letting each level find its own relationship to the slope and to the water below. Its front elevation is defined by two deep pergolas that fold into one another, tracing the form of an “S” across the facade. More than a gesture, the move stitches the two floors into one continuous composition — shading the interiors through the long Galilee summer, framing the view into measured horizontal bands, and softening the mass of the building as it reads from the road.",
    para3: "Inside, the living spaces open fully onto the terraces, blurring the line between sheltered and open. A restrained palette of pale concrete, warm timber, and slender metal profiles keeps the architecture quiet — leaving the landscape, and the shifting shadows the pergolas cast across the day, as the primary material of the house.",
    hero: "ak-house-02.webp",
    gallery: ["ak-house-01.webp", "ak-house-03.webp", "ak-house-04.webp", "ak-house-05.webp"],
    credits: { team: "Tomer Bellish, Hadar Hatav", collaborators: "Rotem Amsalem Interior Design", render: "PB3DVIS" },
  },
  {
    slug: "aa-house",
    updated: "2026-11-09",
    title: "aa house",
    eyebrow: "Private Houses — Alumot",
    type: "Private Houses",
    status: "In Progress",
    year: "2026",
    size: "200 m²",
    plot: "500 m²",
    location: "Alumot, Israel",
    client: "Private",
    description: "A single-storey family home in Kibbutz Alumot, opening toward the sweeping view of the Yavne'el valley. By Bellish Architects.",
    para1: "In the new neighborhood of Kibbutz Alumot, this single-storey home was designed for a young family, on a plot that opens toward the sweeping view of the Yavne'el valley.",
    para2: "The house is planned on one level, organized along a central corridor that separates the private wing from the public one. Glazed along both of its sides, the corridor draws daylight along its full length — a path of light that connects the areas of the house and carries the outside in.",
    para3: "The material palette combines white plaster, exposed concrete, and steel — a restrained composition that keeps the architecture quiet and lets the landscape of the valley lead.",
    hero: "aa-house-hero-1920.webp",
    gallery: ["aa-house-01.webp", "aa-house-02.webp"],
    credits: { team: "Tomer Bellish, Hadar Hatav", collaborators: "Rotem Amsalem Interior Design", render: "PB3DVIS" },
  },
];

export const STATUS_COLORS: Record<Status, string> = {
  'Idea': '#E8B93B',
  'In Progress': '#5FC0E4',
  'Construction': '#D9483B',
  'Complete': '#3E9E5E',
};

/** 'kv house' → 'KV House', 'inside/out house' → 'Inside/Out House'. */
export const displayName = (p: Project) =>
  p.title.replace(/\b\w+/g, (w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)));

export const place = (p: Project) => p.place ?? p.location.replace(/, Israel$/, '');

export const region = (p: Project) => p.eyebrow.split('—')[1].trim();

export const nextProject = (p: Project) => projects[(projects.indexOf(p) + 1) % projects.length];
