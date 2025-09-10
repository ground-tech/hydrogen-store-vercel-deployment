import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { Link } from "react-router";
import { useRef } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import Newsletter from "~/components/Newsletter";


export default function Feature_blogs({ blogs }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (!blogs?.length) return null;

  return (
    <section className="mt-15  bg-[#1d1d1b]">
      <div className="section-px pt-20 pb-20 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl text-white font-bold font-pprg">Journal</h2>
          <div className="flex gap-3">
            <button ref={prevRef} className="p-2 bg-white rounded-4xl">
              <MdKeyboardArrowLeft size={24} />
            </button>
            <button ref={nextRef} className="p-2 bg-white rounded-4xl">
              <MdKeyboardArrowRight size={24} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1.2}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
          className="!pb-10 overflow-visible"
        >
          {blogs.map((article,  idx) => (
            <SwiperSlide key={article.id} className="!h-auto">
              <article className="rounded-sm overflow-hidden group">
              <Link to={`/blogs/news/${article.handle}`}
              className="group relative grid gap-8 overflow-hidden"
              >
                    <div className={idx % 2 === 0 ? "relative aspect-11/10" : " aspect-4/5"}>
                  {article.image?.url ? (
                    <img
                      src={article.image.url}
                      alt={article.image.altText || article.title}
                      loading="lazy"
                      className="h-full fadeIn absolute inset-0 object-cover transition-transform duration-500 backface-hidden group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span>No image</span>
                    </div>
                  )}
                </div>
                <div className={`text-off-white flex flex-col items-start gap-2 z-[9] 
          ${idx % 2 !== 0 ? "p-8" : ""}`}>
                  <h3 className="text-xl text-white font-ppbold mb-1">{article.title}</h3>
                 
                   <p className="font-pprg text-sm text-white"> Read More</p>
                 
                </div>
                </Link>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="mx-auto mt-10 flex max-w-site justify-between border-t border-white/10 pt-10 md:mt-15 md:pt-15">
        <div className="flex w-full justify-between">
       
             <div className="flex flex-col gap-5 md:gap-7 lg:w-1/2">
               <h3 className="whitespace-pre-wrap text-lg font-ppbold text-white">Join our newsletter</h3>
             <Newsletter />
                </div>
             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 500 500" fill="none" className="hidden h-auto w-[5rem] max-w-full text-white/10 md:block" preserveAspectRatio="xMinYMid meet"><path fill="currentColor" d="m500,375c0,23.01-18.66,41.67-41.67,41.67s-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67-18.66-41.67-41.67-41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67-18.66-41.67-41.67-41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67S0,481.34,0,458.33s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67S0,314.67,0,291.67s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67S0,148.01,0,125s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67S101.99,0,125,0s41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67-18.66,41.67-41.67S268.66,0,291.67,0s41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67Z"></path><circle fill="currentColor" cx="458.33" cy="41.67" r="41.67"></circle></svg>
             </div>
        </div>
      </div>
     
    </section>
  );
}
