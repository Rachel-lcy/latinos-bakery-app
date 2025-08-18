
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="pt-24">


      <section className="relative isolate w-screen mx-[calc(50%-50vw)]">

        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[32/11]">
          <Image
            src="/hero.jpeg"
            alt="Fresh Colombian dishes"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>


        <div className="absolute inset-0 flex  justify-center items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 flex  justify-center items-center">
            <div className="max-w-2xl text-white ">
              <h1 className="font-extrabold tracking-tight text-4xl sm:text-6xl leading-tight text-center">
                A Taste of Home in
                <span className="block">Every Bite</span>
              </h1>

              <div className="mt-6 flex  justify-center items-center">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-full
                  bg-amber-400 px-6 py-3 font-semibold uppercase tracking-wide
                  text-white shadow-sm hover:bg-amber-300
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
                >
                  Explore our menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <hr className="mx-auto mt-10 w-full max-w-7xl border-t border-blue-700 p-6" />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          <figure className="relative flex justify-center lg:justify-start">
            <Image
              src="/2.jpeg"
              width={424}
              height={573}
              alt="Bakery"
              className="w-4/5 h-auto rounded-2xl object-cover border-4  shadow-sm"
              priority
            />
          </figure>


          <div className="rounded-2xl  bg-white p-6 sm:p-8 mt-8">

            <span className="py-1 mt-4
            text-[#24336f] font-extrabold uppercase  text-4xl mb-4">
            About us
            </span>

            <p className="text-blue-900 leading-8 font-medium text-xl">
              <strong>Latinos Bakery &amp; Restaurant</strong> is a warm and inviting
              space where the rich flavors of Colombia come to life in every bite. Located
              in the heart of Calgary, we bring a taste of home to the Latin community and
              introduce everyone to our beloved culinary traditions. From fresh-baked
              pandebonos and buñuelos to hearty dishes like bandeja paisa, our menu is a
              celebration of authentic Latin American comfort food. More than just a bakery
              or a restaurant, we’re a cultural experience built on passion, flavor, and
              community.
            </p>

            <div className="mt-6">
              <button
                className="inline-flex items-center justify-center rounded-full
                bg-[#24336f] px-6 py-2 text-white font-semibold text-xl
                hover:bg-[#1b2a66] active:translate-y-px transition"
              >
                Our History
              </button>
            </div>
          </div>
        </div>
      </section>

      <hr className="mx-auto mt-10 w-full max-w-7xl border-t border-blue-700 p-6" />


      <section>
        <div className="bg-amber-500">

          <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-white py-6">
            Our Products
          </h2>


          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center gap-x-20">

              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm ">
                <Image
                  src="/product1.png"
                  alt="Tacos"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                  priority
                />
              </div>


              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/product2.jpg"
                  alt="Fruit drink"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                />
              </div>


              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/product3.png"
                  alt="Flan dessert"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                />
              </div>
            </div>


            <div className="mt-8 pb-8 flex justify-center">
              <button
                className="inline-flex items-center justify-center rounded-full
                bg-red-800 px-8 py-3 text-white font-semibold text-lg
                shadow-sm hover:bg-red-700 active:translate-y-px transition"
              >
                View All
              </button>
            </div>
          </div>
        </div>
      </section>

      <hr className="mx-auto mt-10 w-full max-w-7xl border-t border-blue-700 p-6" />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 mt-12">



        <div className="mt-6 rounded-2xl bg-[#0b1463] px-6 sm:px-10 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">

            <figure className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[420px] aspect-[3/4] rounded-2xl overflow-hidden ring-4 ring-white/15">
                <Image
                  src="/map.png"
                  alt="Map"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </figure>


            <div className="text-white text-center lg:text-left">
              <h2 className="font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl">
                Proudly serving authentic
                <span className="block">Colombian flavors in the</span>
                <span className="block">heart of Calgary.</span>
              </h2>
            </div>
          </div>
        </div>


      <hr className="mx-auto mt-10 w-full max-w-7xl border-t border-blue-700 p-6" />
      </section>





    </main>
  );
}
