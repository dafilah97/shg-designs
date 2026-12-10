import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Work from '@/components/sections/Work'
import Services from '@/components/sections/Services'
import Process from '@/components/sections/Process'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getServicePrices } from '@/lib/prices'

export const revalidate = 300

export default async function Home() {
  const prices = await getServicePrices()

  return (
    <>
      <Navbar />
      <main>
        <Hero prices={prices} />
        <Work />
        <Services prices={prices} />
        <Process prices={prices} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
