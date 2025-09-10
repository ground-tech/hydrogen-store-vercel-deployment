import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useRef } from "react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router";

export default function CollectionList({ collections }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (!collections?.length) return null;

  return (
    <section className="my-15 md:my-20">
      <div className="section-px overflow-hidden">
        {/* Heading + arrows */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-pprg">Trending Now</h2>
          <div className="flex gap-2">
            <button
              ref={prevRef}
              className="swiper-button-prev-custom p-2  bg-white rounded-4xl"
            >
              <MdKeyboardArrowLeft size={24} />
            </button>
            <button
              ref={nextRef}
              className="swiper-button-prev-custom p-2  bg-white rounded-4xl"
            >
              <MdKeyboardArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={3}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            // Attach refs before Swiper initializes
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            320: { slidesPerView: 1.2 },
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
          className="!pb-10 overflow-visible"
        >
          {collections.map((collection) => (
            <SwiperSlide key={collection.id}>
              <Link to={`/collections/${collection.handle}`} className="block group">
                <div className="aspect-[4/5] bg-gray-100 rounded-s-sm overflow-hidden relative">
                  {collection.image ? (
                    <>
                    <img
                      src={collection.image.url}
                      alt={collection.image.altText || collection.title}
                      className="w-full h-full object-cover transition-opacity duration-300 md:group-hover:opacity-0"
                    />
                     {collection.metafield?.reference?.image?.url && (
            <img
              src={collection.metafield.reference.image.url}
              alt={collection.metafield.reference.image.altText || collection.title}
              className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span>No image</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col mt-2.5">
                <h3 className="mt-2 mb-1 text-lg font-medium font-ppbold">
                  {collection.title}
                </h3>
                <p className="text-[13px] font-pprg">Shop Now</p>
                </div>
               
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
