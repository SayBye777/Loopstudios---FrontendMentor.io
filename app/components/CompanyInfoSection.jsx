import Image
 from "next/image"
export default function CompanyInfoSection() {
    return (
        <section className="my-15 flex flex-col lg:flex-row w-full h-[600px] lg:relative">
            <div className="w-4/5 mx-auto">
                <Image
                    src="/desktop/image-interactive.jpg"
                    alt="interactive"
                    width={900}
                    height={600}
                    className=""
                />
            </div>
            <div className="lg:mr-[10%] lg:mt-[10%] p-20 lg:absolute font-alata bg-white lg:h-[500px] right-0 text-center lg:text-left lg:w-[40%] mx-auto mb-10"> 
                <h1 className="text-4xl lg:text-6xl text-black uppercase">The leader in interactive VR</h1>
                <p className="text-gray-500 md:text-md text-lg my-8 leading-7">
                    Founded in 2011, Loopstudios has been producing world-class virtual reality 
                    projects for some of the best companies around the globe. Our award-winning 
                    creations have transformed businesses through digital experiences that bind 
                    to their brand.
                </p>
            </div>
        </section>
    )
}