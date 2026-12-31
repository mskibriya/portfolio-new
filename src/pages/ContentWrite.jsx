import Container from '../components/Container'

const ContentWrite = () => {
  return (
    <section className="py-20 bg-[#1a2234] min-h-screen text-white">
      <Container>
        <h1 className="text-4xl font-bold text-green-400">Content Write</h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
          With 3 years of experience in content writing, I craft clear,
          engaging, and SEO-friendly copy that connects with readers and
          strengthens brand voices. From informative blog posts and website
          content to persuasive product descriptions and social media captions,
          I focus on thorough research, natural keyword integration, and
          easy-to-read structure. My goal is to deliver original, well-edited
          content that answers audience questions, builds trust, and encourages
          meaningful action across digital platforms.
        </p>
      </Container>
    </section>
  )
}

export default ContentWrite