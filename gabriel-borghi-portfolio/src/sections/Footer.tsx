import Container from '../components/Container.tsx'

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/6 py-8">
      <Container className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-lg font-semibold text-white">Gabriel Borghi</p>
          <p className="mt-1 text-sm text-white/50">
            Todos os direitos reservados
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label="LinkedIn"
            className="rounded-full border border-glow-purple/20 bg-white/5 p-3 text-white/80 transition hover:border-glow-purple/50 hover:text-glow-purple"
          >
            <span className="font-bold">in</span>
          </a>

          <a
            href="#"
            aria-label="GitHub"
            className="rounded-full border border-glow-purple/20 bg-white/5 p-3 text-white/80 transition hover:border-glow-purple/50 hover:text-glow-purple"
          >
            <span className="font-bold">GH</span>
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="rounded-full border border-glow-purple/20 bg-white/5 p-3 text-white/80 transition hover:border-glow-purple/50 hover:text-glow-purple"
          >
            <span className="font-bold">IG</span>
          </a>
        </div>
      </Container>
    </footer>
  )
}

export default Footer