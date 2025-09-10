import { Link} from 'react-router';
import {Image} from '@shopify/hydrogen';
import { FaArrowRightLong } from "react-icons/fa6";

function Hero() {
  return (
    <section className='relative h-screen w-full flex flex-col justify-end overflow-hidden'>
         <div className='relative px-10 max-md:px-3.5 py-10 z-1 bg-linear-to-t'>
         <div className='max-w-full'>
           <div className='flex max-md:flex-col justify-between mb-8 pb-8 border-b border-amber-50'>
              <div className='flex flex-col items-start gap-6'>
              <h2 className='text-7xl max-md:text-5xl font-ppbold text-white max-w-2xl uppercase'>BEAT THE HEAT</h2>
              <p className='text-white text-[16px]'>Breathable polos to keep your cool</p>
              <Link to="/collections/all" className='flex py-3 px-6 font-pprg rounded-3xl max-w-sm bg-white min-md:hidden'> 
                       Explore the Collection
                       </Link>
            </div>
             <Link to="/collections/all" className='flex p-2 rounded-md max-w-sm bg-white max-md:hidden'> 
                 <Image
         className='rounded-sm max-w-[5rem]'
         loading= "lazy"
         src="/images/Hero_thumb.avif"
         width={81} 
        height={122}  
       
         />
        <div className='flex flex-col px-2 pr-6 text-black justify-between'>
          <div className='text-sm font-ppbold'>THE COURSE POLO</div>
         <div className='flex text-sm gap-1.5 items-center font-ppbold'>
           Explore the Collection
           <FaArrowRightLong />
         </div>
        </div>
             </Link>
                       
           </div>
         </div>
         </div>
        <div className='absolute inset-0 overflow-clip'>
         <picture>
     {/* Mobile image (max-width: 640px) */}
     <source
       media="(max-width: 640px)"
       srcSet="/images/hero_mobile.avif"
     />
   
     {/* Tablet image (max-width: 1024px) */}
     <source
       media="(max-width: 1024px)"
       srcSet="/images/hero_banner.avif"
     />
   
     {/* Default (desktop) image */}
     <img
       src="/images/hero_banner.avif"
       alt="Hero Banner"
        width={1920}   // 👈 required
        height={1080}  // 👈 required
       sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              1920px"
       className="w-full h-full object-cover"
       loading="eager"
     />
   </picture>
        </div>
       
          
         </section>
  )
}

export default Hero