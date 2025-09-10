
import { ProductItem } from '~/components/ProductItemSlider';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md"
import {useRef} from "react";

import { Navigation, Pagination } from 'swiper/modules';



export default function Featured_collection({collection}) {
      const prevRef = useRef(null);
  const nextRef = useRef(null);
  if (!collection) return null;


  

  return (
    <section className="my-15 md:my-20 ">
    <div className='section-px overflow-hidden'>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-pprg">Trending Now</h2>
        <div className="flex gap-3">
          <button ref={prevRef} className="swiper-button-prev-custom p-2  bg-white rounded-4xl">
          <MdKeyboardArrowLeft size={24}/>
        </button>
          <button  ref={nextRef} className="swiper-button-next-custom p-2  bg-white rounded-4xl">
          <MdKeyboardArrowRight size={24} />
        </button>
        </div>
      </div>
       <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={2}
        // pagination={{clickable: true}}
        onBeforeInit={(swiper) => {
          // attach refs to swiper navigation
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        breakpoints={{
          320: {slidesPerView: 1.2},
          640: {slidesPerView: 3.2},
          1024: {slidesPerView: 4.2},
        }}
        className="!pb-10 overflow-visible"
      >
  {collection.products.edges.map(({ node }) => (
        <SwiperSlide key={node.id} className="!h-auto"> 
          <div className="">
            <ProductItem product={node} />
          </div>
        </SwiperSlide>
      ))}
        </Swiper>
        </div>
    </section>
  );
}
