import Image from "next/image";
import NavLinks from "./Header/NavLinks";

export default function Footer(){
    return(
        <>
            <footer className=" hidden lg:block w-full p-6 bg-black text-white">
                <div className="w-4/5 mx-auto flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <Image src="/logo.svg" alt="logo" width={143} height={15} className="cursor-pointer" />
                        <div className="flex gap-4">
                            <Image src="/icon-facebook.svg" alt="facebook" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-twitter.svg" alt="twitter" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-pinterest.svg" alt="pinterest" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-instagram.svg" alt="instagram" width={20} height={20} className="cursor-pointer"/>
                        </div>
                    </div>
                    <div className="flex justify-between items-center font-sm">
                        <NavLinks/>
                        <p className="">© 2024 Loopstudios. All rights reserved.</p>
                    </div>

                    
                </div>
            </footer>
            <footer className=" lg:hidden w-full p-6 bg-black text-white">
                <div className="w-4/5 mx-auto flex flex-col items-center gap-4">
                        
                        <Image src="/logo.svg" alt="logo" width={143} height={15} className="cursor-pointer" />
                        <NavLinks/>
                        <div className="flex gap-4">
                            <Image src="/icon-facebook.svg" alt="facebook" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-twitter.svg" alt="twitter" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-pinterest.svg" alt="pinterest" width={20} height={20} className="cursor-pointer"/>
                            <Image src="/icon-instagram.svg" alt="instagram" width={20} height={20} className="cursor-pointer"/>
                        </div>
                   
                    <div className="flex justify-between items-center font-sm">
                        
                        <p className="">© 2024 Loopstudios. All rights reserved.</p>
                    </div>

                    
                </div>
            </footer>
            
        </>
    )
}