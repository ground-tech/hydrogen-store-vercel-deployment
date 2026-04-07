
export default function HeroBanner({ heading, ctaText, ctaUrl, bgDesktop, bgMobile }) {
  return (
    <section className='relative h-screen w-full flex flex-col justify-end overflow-hidden'>
      <div className='relative px-10 max-md:px-3.5 py-10 z-1 bg-linear-to-t'>
        <div className='max-w-full'>
          <div className='flex max-md:flex-col justify-between mb-8 pb-8 border-b border-amber-50'>
            <div className='flex flex-col items-start gap-6'>
              <h2 className='text-7xl max-md:text-5xl font-ppbold text-white max-w-2xl uppercase'>
                {heading}
              </h2>
              
              <a href={ctaUrl} className='flex py-3 px-6 font-pprg rounded-3xl max-w-sm bg-white '>
                {ctaText}
              </a>
            </div>
           
          </div>
        </div>
      </div>

      <div className='absolute inset-0 overflow-clip font'>
        <picture>
          {/* Mobile image (max-width: 640px) */}
          {bgMobile?.url && <source media="(max-width: 640px)" srcSet={bgMobile.url} />}

          {/* Tablet image (max-width: 1024px) */}
          {bgDesktop?.url && <source media="(max-width: 1024px)" srcSet={bgDesktop.url} />}

          {/* Default (desktop) image */}
          {bgDesktop?.url && (
            <img
              src={bgDesktop.url}
              alt={bgDesktop.altText || 'Hero Banner'}
              width={1920}
              height={1080}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1920px"
              className="w-full h-full object-cover"
              loading="eager"
            />
          )}
        </picture>
      </div>
    </section>
  );
}
