"use client"
import { useState } from "react"
import Image from "next/image"
import NavLinks from "./NavLinks"

export default function MobileHeader() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className="w-full bg-[url(/mobile/image-hero.jpg)] h-[700px] bg-cover bg-center bg-no-repeat">
            <div className="w-4/5 mx-auto flex justify-between items-center pt-6">
                <Image
                    src="/logo.svg"
                    alt="logo"
                    width={143}
                    height={25}                
                />
                <Image
                    src="/icon-hamburger.svg"
                    alt="hamburger"
                    width={25}
                    height={25}                                  
                    onClick={() => setIsOpen(!isOpen)}
                />
                {isOpen && (
                    <div className="bg-black absolute top-0 left-0 h-full w-full z-10">
                        <div className="w-4/5 mx-auto pt-6 flex justify-between">
                            <Image
                                src="/logo.svg"
                                alt="logo"
                                width={143}
                                height={25}
                                className=""                
                            />
                            <Image
                                src="/icon-close.svg"
                                alt="close"
                                width={25}
                                height={25}
                                className=""
                                onClick={() => setIsOpen(!isOpen)}
                            />
                        </div>
                        <NavLinks/>
                    </div>
                )}
            </div>
            <div className="flex flex-1 items-center h-[500px]">
                <div className="border-2 border-white px-6 py-8 max-w-md mx-auto">
                    <h1 className="text-6xl text-white text-left uppercase">
                        Immersive experiences that deliver
                    </h1>
                </div>
            </div>
        </div>
  )
}