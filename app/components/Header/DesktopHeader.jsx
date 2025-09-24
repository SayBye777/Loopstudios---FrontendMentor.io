import Image from "next/image";
import NavLinks from "./NavLinks";

export default function DesktopHeader() {
  return (
    <div className="bg-[url(/desktop/image-hero.jpg)] h-[650px] bg-cover w-full bg-center bg-no-repeat">
      <div className="w-4/5 h-full mx-auto flex flex-col">
        
        
        <div className="flex justify-between mt-10">
          <div className="h-20">
            <Image 
              src="/logo.svg" 
              alt="logo" 
              width={143} 
              height={15} 
              className="w-full cursor-pointer" 
            />
          </div>
          <NavLinks/>         
        </div>
        
        
        <div className="flex flex-1 items-center">
          <div className="border-2 border-white px-10 py-8 max-w-xl">
            <h1 className="text-6xl text-white text-center uppercase">
              Immersive experiences that deliver
            </h1>
          </div>
        </div>

      </div>
    </div>
  )
}
