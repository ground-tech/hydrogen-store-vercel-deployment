import {Image} from '@shopify/hydrogen';
import {useEffect, useState, useRef} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import { Scrollbar } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/scrollbar';


export function ProductGallery({images}) {
  
  const [isMobile, setIsMobile] = useState(null);
  const swiperRef = useRef(null);
  useEffect(() => {
    // 👈 Reset to first slide when images change
    if (swiperRef.current) {
      swiperRef.current.slideTo(0);
    }
  }, [images]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile === null) {
    return (
      <div className="h-[460px] w-full bg-gray-100 animate-pulse rounded-md" />
    );
  }

  return (
    <>
      {isMobile ? (
        // 👉 Mobile View - Swiper Slider
        <Swiper 
        modules={[Scrollbar]}
        spaceBetween={10} 
        slidesPerView={1}
        scrollbar={{ draggable: true }}
         onSwiper={(swiper) => (swiperRef.current = swiper)}
         >
          {images.map((img) => (
            <SwiperSlide key={img.id}>
              <Image
                src={img.url}
                alt={img.altText || ''}
                className="w-full object-cover fade-in"
                 sizes="(min-width: 45em) 400px, 100vw"
                aspectRatio='4/5'
                
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        // 👉 Desktop View - Main + Side Scroll
        <div className="grid lg:grid-cols-3 lg:gap-4 lg:h-[90vh]">
          <div className="col-span-12 lg:col-span-2 h-full h-product-main">
            <Image
              src={images[0].url}
              alt={images[0].altText || ''}
               sizes="(min-width: 45em) 400px, 100vw"
              className="w-full h-full object-cover fade-in"
            />
          </div>
         <div className="relative w-full mt-4 lg:mt-0">
           <div className="col-span-12 g:col-span-1 overflow-y-scroll hidden-scrollbar space-y-4 h-product-main">
            {images.slice(1).map((img) => (
              <Image
                key={img.id}
                src={img.url}
                alt={img.altText || ''}
                 sizes="(min-width: 45em) 400px, 100vw"
                className="w-full aspect-[3/4] object-cover rounded fade-in"
              />
            ))}
          </div>
         </div>
        </div>
      )}
    </>
  );
}
