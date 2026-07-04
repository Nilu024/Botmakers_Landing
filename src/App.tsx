import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { CompetitionsEvents } from '@/components/sections/CompetitionsEvents'
import { UserJourney } from '@/components/sections/UserJourney'
import { WhatIsBotLeague } from '@/components/sections/WhatIsBotLeague'
import { Categories } from '@/components/sections/Categories'
import { Disciplines } from '@/components/sections/Disciplines'
import { WhyRegister } from '@/components/sections/WhyRegister'
import { JoinEcosystem } from '@/components/sections/JoinEcosystem'
import { Sponsors } from '@/components/sections/Sponsors'
import { Footer } from '@/components/sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main>
        <Hero />
        <CompetitionsEvents />
        <UserJourney />
        <WhatIsBotLeague />
        <Categories />
        <Disciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  )
}

export default App
