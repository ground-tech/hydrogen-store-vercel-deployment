
import {useState, useRef, useEffect, useLayoutEffect} from 'react';

export default function ProductTabs({product}) {
  const [activeTab, setActiveTab] = useState(null);
  const [lineStyle, setLineStyle] = useState({});
  const tabRefs = useRef({});

  // Metafields config
  const tabsConfig = [
    {key: 'fabric', label: 'Fabric'},
    {key: 'fabric_technology', label: 'Fabric Technology'},
    {key: 'product_features', label: 'Product Features'},
    {key: 'size_guide', label: 'Size Guide'},
    {key: 'sustainability', label: 'Sustainability & Certifications'},
    {key: 'composition_care', label: 'Composition & Care'},
  ];

  // Convert metafields array to object
  const metafields = {};
  product?.metafields?.forEach((mf) => {
    if (mf?.key && mf?.value) {
      metafields[mf.key] = mf.value;
    }
  });

  // Set first available tab as active (only once)
  useEffect(() => {
    if (!activeTab) {
      const firstAvailable = tabsConfig.find((tab) => metafields[tab.key]);
      if (firstAvailable) {
        setActiveTab(firstAvailable.key);
      }
    }
  }, [product]);

  // Animate underline after DOM update
  useLayoutEffect(() => {
    const el = tabRefs.current?.[activeTab];
    if (el) {
      setLineStyle({
        width: el.offsetWidth + 'px',
        left: el.offsetLeft + 'px',
      });
    }
  }, [activeTab]);

  if (!activeTab) return null;

  return (
    <section className="relative">
      <div className="section-px my-15 lg:my-20">
        <h2 className="text-xl font-ppbold capitalize mb-6 lg:mb-11">
          Product Details
        </h2>

        

        {/* Tabs */}
        <div className="relative w-full border-b border-gray-300">
          <div className="flex flex-wrap gap-4 md:gap-8">
            {tabsConfig.map(
              (tab) =>
                metafields[tab.key] && (
                  <button
                    key={tab.key}
                    ref={(el) => (tabRefs.current[tab.key] = el)}
                    onClick={() => setActiveTab(tab.key)}
                    className={`text-xs relative border-0 pb-2 text-left tracking-tight uppercase font-bold ${
                      activeTab === tab.key ? 'text-black' : 'text-gray-500'
                    }`}
                  >
                    {tab.label}
                  </button>
                ),
            )}
          </div>

          {/* Animated underline */}
          <span
            className="absolute bottom-0 h-[2px] bg-black transition-all duration-300 ease-out"
            style={lineStyle}
          />
        </div>

        {/* Tab content */}
        <div className="py-6">
          {tabsConfig.map(
            (tab) =>
              activeTab === tab.key &&
              metafields[tab.key] && (
                <div className='max-w-4xl text-p4 divide-y divide-dotted divide-gray-300'
                  key={tab.key}
                  dangerouslySetInnerHTML={{__html: metafields[tab.key]}}
                />
              ),
          )}
        </div>
      </div>
    </section>
  );
}

