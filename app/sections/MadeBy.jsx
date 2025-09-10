

function MadeBy() {
    const gridItems = [
  {
    icon: "/images/icon1.svg",
    title: "Next Day Delivery",
    description: "We offer next day delivery on all our products shipping to the United Kingdom."
  },
  {
    icon: "/images/icon2.svg",
    title: "Free Mulligans",
    description: "That’s a free money back guarantee if you’re not 100% satisfied. No guilt in a mulligan here."
  },
  {
    icon: "/images/icon3.svg",
    title: "Made by Golfers",
    description: "We spend a lot of time on the golf course. So much that we decided to make a brand that produced the highest quality golf wear tested on the links."
  }
];

  return (
    <section className='relative'>
        <div className='section-px border-0 border-b border-t'>
          <div className='max-w-full flex flex-col md:flex-row'>
          {gridItems.map((item) => (
            <div key={item.title} className='flex flex-1  flex-col border-gray-300 border-0  border-b md:border-r py-8 first:pl-0 md:px-5 md:py-20 lg:px-10 last:border-r-0'>
                <div className='flex flex-row md:flex-col  items-start gap-4'>
                     <img
                    src={item.icon}
                   alt={item.title}
                    className="mb-3 w-full max-w-[3.25rem] object-contain"
                    />
                   
                    <div>
                        <h3 className='text-xl font-ppbold mb-2'>{item.title}</h3>
                        <p className='text-[15px] font-pprg'>{item.description}</p>
                    </div>
                </div>
            </div>
            ))}
          </div>
        </div>
    </section>
  )
}

export default MadeBy