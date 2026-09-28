import PageHero from '../components/PageHero'

const WIX = id => `https://static.wixstatic.com/media/${id}~mv2.jpg`

const images = [
  '763cd0_bed06aa783e64381abfd51b75a9645ca',
  '763cd0_98746ffaf6f44cbcae6f6bb847b5ed76',
  '763cd0_050ffff93a554810967a0c57e5d07f4e',
  '763cd0_d9b3105cac174a48bb9e6d4775d12179',
  '763cd0_249e72c869974199932fbac8c808bbb3',
  '763cd0_c48c8fddcd014cb3af5b0b73748af530',
  '763cd0_52999549a22b4f83948c178ce7621328',
  '763cd0_7967671c06444dea94fcdfae6fbbad8e',
  '763cd0_a4f0abebaa0b4ee39805430e67b41508',
  '763cd0_371a17ca3be342c8aa6e911bd44c25b3',
  '763cd0_b6e5153a69394119b7fc6ea3bcacbe96',
  '763cd0_0898124052924f7caeddde35b46dd0c9',
  '763cd0_4f02b06d890240a5b94e018dc9b59327',
  '763cd0_641cf5240c7343aa94328a41423df134',
  '763cd0_ccaac371880945d7a858465a5d957104',
  '763cd0_625f4f5e597c47e1a4621bbfa9821783',
  '763cd0_44422afd886a4940af4f4cd98d9823e4',
  '763cd0_eae36960ea4c4887bb1b23aed8e5cbdb',
  '763cd0_3fbb06e839bb4c2fabefa5219ef7795a',
  '763cd0_34360dd9ed964cb0b71e56ec30101a0c',
  '763cd0_e6d4d2cb7e43425b98b54adbea8be8ee',
  '763cd0_cdc2ccb91c984ce484efe8dbfc173876',
  '763cd0_7ddc3882d63f42778684ad68752e9925',
  '763cd0_57b4927b69474c908dbda44749d34a30',
  '763cd0_f3d0c38354b34775bbf9ce96a582235d',
]

export default function Gallery() {
  return (
    <>
      <PageHero
        label="Our Space"
        title="Gallery"
        subtitle="A glimpse into the warm, vibrant spaces and joyful moments that make The Nestery feel like a second home."
      />

      <section className="section">
        <div className="container">
          <div className="gallery-full">
            {images.map((id, i) => (
              <img
                key={id}
                src={WIX(id)}
                alt={`The Nestery photo ${i + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
