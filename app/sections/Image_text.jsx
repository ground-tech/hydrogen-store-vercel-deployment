import {Image} from '@shopify/hydrogen';

export default function Image_text({title, description, image }) {
  return (
     <section className="section-px  px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {image  && (
          <Image
            src={image .url}
            alt={image .altText || 'About section image'}
            sizes="(min-width: 45em) 50vw, 100vw"
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        )}
        <div className='max-w-[62ch] space-y-8 md:space-y-10 md:justify-self-center'>
          {title  && (
            <h2 className="text-4xl font-ppbold mb-8 uppercase">{title}</h2>
          )}
          {description  && (
            <div className="text-[1rem] text-gray-700 space-y-6 whitespace-pre-line">
              {description}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
