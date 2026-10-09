import PageHero from '../components/PageHero'

const images = [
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
  ['teddy-bear.jpg', 'Baby sitting on the grass with a teddy bear'],
  ['playground.webp', 'Playground slide'],
  ['wooden-block.webp', 'Toddler picking up a wooden block'],
  ['autumn-leaves.jpg', 'Child exploring autumn leaves'],
  ['drawing-table.jpg', 'Child drawing at a table'],
  ['shape-blocks.jpg', 'Colourful shape blocks'],
  ['baby-outdoors.jpg', 'Baby exploring outdoors'],
  ['toy-car.jpg', 'Child playing with a toy car'],
  ['blanket-fort.jpg', 'Toddler and adult playing in a blanket fort'],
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
