import { useState } from 'react'
import { track } from './analytics.ts'
import { AboutModal } from './components/AboutModal.tsx'
import { Footer } from './components/Footer.tsx'
import { Hero } from './components/Hero.tsx'
import { NavBar } from './components/NavBar.tsx'
import { PromptModal } from './components/PromptModal.tsx'
import { TextureCard } from './components/TextureCard.tsx'
import { prompts, type TexturePrompt } from './data/prompts.ts'

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false)
  // The texture outlives `promptOpen` so it stays visible while the modal closes.
  const [texture, setTexture] = useState<TexturePrompt>()
  const [promptOpen, setPromptOpen] = useState(false)

  const openAbout = () => {
    setAboutOpen(true)
    track('Open about')
  }
  const openPrompt = (next: TexturePrompt) => {
    setTexture(next)
    setPromptOpen(true)
    track('Open prompt', { texture: next.name })
  }

  return (
    <>
      <NavBar onAboutClick={openAbout} />
      <main>
        <Hero />
        <div className="texture-grid">
          {prompts.map((prompt) => (
            <TextureCard key={prompt.id} texture={prompt} onOpen={openPrompt} />
          ))}
        </div>
      </main>
      <Footer onAboutClick={openAbout} />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      {texture && (
        <PromptModal texture={texture} open={promptOpen} onClose={() => setPromptOpen(false)} />
      )}
    </>
  )
}
