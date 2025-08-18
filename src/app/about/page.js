import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="pt-24">

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 mt-12 mb-18">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          <figure className="relative flex justify-center lg:justify-start">
            <Image
              src="/ap3.jpg"
              width={424}
              height={573}
              alt="Bakery"
              className="w-4/5 h-auto rounded-2xl object-cover border-4  shadow-sm"
              priority
            />
          </figure>


          <div className="rounded-2xl  bg-white p-6 sm:p-8 mt-20">

            <span className="py-1 mt-4
            text-red-900 font-extrabold uppercase  text-4xl mb-4">
            Baked With Tradition, Served With Love
            </span>
            <h3 className="text-orange-400 text-base">Our Journey</h3>

            <p className="text-blue-900 leading-8 font-medium text-xl">
              <strong>Latinos Bakery &amp; Restaurant</strong>  was born from a love of sharing authentic Colombian flavors with the Calgary community. What started as a small dream of bringing traditional recipes to a new home has grown into a place where people can gather, celebrate culture, and enjoy the warmth of homemade food. Every dish we serve carries a piece of our heritage and the joy of creating something fresh every day.
            </p>

            <div className="mt-6">
              <button
                className="inline-flex items-center justify-center rounded-full
                bg-[#24336f] px-6 py-2 text-white font-semibold text-xl
                hover:bg-red-900 active:translate-y-px transition"
              >
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-screen mx-[calc(50%-50vw)] bg-amber-500 py-12">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">

          <div className="relative mx-auto w-full max-w-3xl aspect-[16/6] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src="/tomatoes.jpg"
              alt="Fresh tomatoes"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 800px"
              priority
            />
          </div>


          <p className="mx-auto mt-8 max-w-3xl text-white text-base sm:text-lg leading-8 font-medium">
            We believe in <strong>authenticity, community, and quality</strong>. From carefully
            selected ingredients to time-honored recipes, everything we do reflects our dedication
            to tradition. We value connection, celebrating culture, and offering every guest the
            warm hospitality that feels like home.
          </p>
        </div>
      </section>

      <section>
        <div >

          <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-blue-900 py-6 mt-12 mb-8">
            The Flavours of Colombia
          </h2>


          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center gap-x-20">

              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm ">
                <Image
                  src="/food1.png"
                  alt="Tacos"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                  priority
                />
              </div>


              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/food2.jpg"
                  alt="Fruit drink"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                />
              </div>


              <div className="relative w-[372px] h-[279px] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/food3.jpg"
                  alt="Flan dessert"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 372px"
                />
              </div>
            </div>


            <p className="text-blue-900 leading-8 font-medium text-xl mt-12 mb-12">
              From the soft, cheesy bite of a pandebono to the comforting heartiness of bandeja paisa, our menu celebrates the richness of Colombian cuisine. Each dish tells a story of family, tradition, and the vibrant flavors of Latin America, inviting everyone to experience a taste of Colombia right here in Calgary.
            </p>
          </div>
        </div>
              <hr className="mx-auto mt-10 w-full max-w-7xl border-t border-blue-700 p-6" />
      </section>

    </main>
  );
}
