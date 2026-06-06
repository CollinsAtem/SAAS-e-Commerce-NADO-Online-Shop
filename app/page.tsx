import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import ProductsStrip from '@/components/home/ProductsStrip'
import Collections from '@/components/home/Collections'
import Testimonials from '@/components/home/Testimonials'
import Partners from '@/components/home/Partners'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import BrandAmbassador from '@/components/home/BrandAmbassador'
import { getHomeProducts, getTestimonials } from '@/lib/supabase/queries'

export default async function HomePage() {
  const [products, testimonials] = await Promise.all([
    getHomeProducts(),
    getTestimonials(),
  ])

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge">
          <ProductsStrip products={products} />
          <Collections />
          <Testimonials testimonials={testimonials} />
          <Partners />
        </div>
        <WhyChooseUs />
        <BrandAmbassador />
      </main>
      <Footer />
    </>
  )
}
