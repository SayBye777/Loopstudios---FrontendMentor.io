import DesktopHeader from "./Header/DesktopHeader";
import MobileHeader from "./Header/MobileHeader";

export default function Header() {
  return (
    <>
      <header className="hidden lg:block">
          <DesktopHeader/>            
      </header>
      <header className="lg:hidden">
        <MobileHeader/>
      </header>  
    </>
  )
}