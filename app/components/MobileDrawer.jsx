import {useAside} from '~/components/Aside';
import {HeaderMenu} from '~/components/Header';
import { IoCloseOutline } from "react-icons/io5";

export function MobileDrawer({menu, primaryDomainUrl, publicStoreDomain}) {
  const {type, close} = useAside();
  const expanded = type === 'mobile';

  return (
    <div
      className={`fixed inset-0 z-[9999] transition-opacity duration-300 ${
        expanded ? 'bg-black/50 pointer-events-auto' : 'pointer-events-none opacity-0'
      }`}
      aria-modal
      role="dialog"
    >
      {/* Backdrop */}
      <button
        className="absolute inset-0 w-full h-full cursor-default"
        onClick={close}
        aria-label="Close backdrop"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 h-screen w-full  bg-silk shadow-md transition-transform duration-300 ease-in-out
        ${expanded ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <header className="flex items-center justify-between p-4">
         
          <button
            className="text-2xl"
            onClick={close}
            aria-label="Close"
          >
            <IoCloseOutline size={30} />
          </button>
        </header>

        <main className="p-4 overflow-y-auto">
          <HeaderMenu
            menu={menu}
            viewport="mobile"
            primaryDomainUrl={primaryDomainUrl}
            publicStoreDomain={publicStoreDomain}
          />
           <div className="flex justify-between items-center mb-4">
     
      <button onClick={() => window.location.href = '/account'} className="text-lg">
        Sign In
      </button>
      </div>
       <div className="pt-6 border-t mt-6">
      <p className="text-xs text-gray-500">© 2025 Your Brand</p>
    </div>
        </main>
      </aside>
    </div>
  );
}