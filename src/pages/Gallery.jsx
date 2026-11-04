import PageHero from '../components/PageHero'

const images = [
  ['friends-puzzle.jpg', 'Two children building a puzzle together'],
  ['girl-clapping.jpg', 'Excited girl clapping beside a stacking toy'],
  ['treasure-hunt.jpg', 'Children on an outdoor treasure hunt with a magnifying glass'],
  ['baby-playing-toys.jpg', 'Smiling baby playing with colourful toys'],
  ['girl-xylophone.jpg', 'Little girl playing a xylophone'],
  ['boy-shape-sorter.jpg', 'Boy playing with a wooden shape sorter'],
  ['girl-wooden-toys.jpg', 'Smiling girl playing with wooden toys'],
  ['boy-play-kitchen.jpg', 'Boy cooking in a play kitchen'],
  ['girl-on-puzzle-mat.jpg', 'Girl lying on a colourful puzzle-piece mat'],
  ['stacking-rings.jpg', 'Child stacking colourful rings'],
  ['girl-holding-oranges.jpg', 'Smiling girl holding orange halves'],
  ['boy-science-experiment.jpg', 'Boy in safety goggles doing a science experiment'],
  ['baby-crawling-blocks.jpg', 'Baby crawling towards soft blocks'],
  ['girl-plasticine-art.jpg', 'Girl making plasticine figures'],
  ['boy-peg-board.jpg', 'Toddler sorting rings on a peg board'],
  ['girl-bead-board.jpg', 'Toddler placing beads on a board'],
  ['boy-crafts.jpg', 'Boy painting and gluing crafts'],
  ['girl-writing.jpg', 'Smiling girl writing in a notebook'],
  ['painted-hands.jpg', 'Girl showing her painted hands'],
  ['toddler-wooden-toy.jpg', 'Toddler playing with a wooden toy'],
  ['classroom-circle.webp', 'Educator playing a game with preschoolers'],
  ['finger-painting.webp', 'Child finger painting'],
  ['toddlers-walking.jpg', 'Two toddlers walking hand in hand'],
  ['garden.webp', 'Preschoolers exploring a garden'],
  ['baby-crawling.jpg', 'Baby crawling'],
  ['play-blocks.webp', 'Wooden blocks spelling PLAY'],
  ['outdoor-discovery.jpg', 'Girl discovering things outdoors'],
  ['colouring.webp', 'Child colouring'],
  ['bead-maze.webp', 'Bead maze toy'],
  ['tricycle.jpg', 'Toddler riding a tricycle'],
  ['block-tower.jpg', 'Child building a block tower'],
  ['crayon-drawing.webp', 'Child drawing with a crayon'],
  ['wooden-block.webp', 'Toddler picking up a wooden block'],
  ['autumn-leaves.jpg', 'Child exploring autumn leaves'],
  ['shape-blocks.jpg', 'Colourful shape blocks'],
  ['baby-outdoors.jpg', 'Baby exploring outdoors'],
  ['toy-car.jpg', 'Child playing with a toy car'],
  ['orange-toy.webp', 'Child holding a toy'],
  ['colourful-toys.webp', 'Colourful toys'],
]

export default function Gallery() {
  return (
    <>
      <PageHero
        label="Play, Explore, Discover"
        title="Gallery"
        subtitle="Building, creating, investigating, and learning alongside friends: everyday moments are opportunities to grow."
      />

      <section className="section">
        <div className="container">
          <div className="gallery-full">
            {images.map(([file, alt]) => (
              <img key={file} src={`/images/${file}`} alt={alt} loading="lazy" />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
