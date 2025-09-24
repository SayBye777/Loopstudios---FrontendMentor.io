export default function CreationsSection() {
    const creations = [
        { id: 1, title: "Deep Earth", img: "image-deep-earth.jpg" },
        { id: 2, title: "Night Arcade", img: "image-night-arcade.jpg" },
        { id: 3, title: "Soccer Team VR", img: "image-soccer-team.jpg" },
        { id: 4, title: "The Grid", img: "image-grid.jpg" },
        { id: 5, title: "From Up Above VR", img: "image-from-above.jpg" },
        { id: 6, title: "Pocket Borealis", img: "image-pocket-borealis.jpg" },
        { id: 7, title: "The Curiosity", img: "image-curiosity.jpg" },
        { id: 8, title: "Make It Fisheye", img: "image-fisheye.jpg" },
    ]; 
    return (
        <section className="w-full mt-10 lg:mt-0">
            <div className="mb-10 lg:mb-20 w-4/5 mx-auto uppercase text-center flex flex-col lg:flex-row justify-between">
                <h2 className="text-4xl font-semibold">Our Creations</h2>
                <button className="hidden lg:block border-2 uppercase border-black px-6 py-2 font-bold hover:text-white hover:bg-black cursor-pointer">See All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 w-4/5 mx-auto">
                {creations.map((creation) => (
                    <div key={creation.id} className="hidden lg:block relative group cursor-pointer hover:opacity-50">
                        <img src={`/desktop/${creation.img}`} alt={creation.title} className="w-full h-auto " />
                        <div className="absolute inset-0 flex items-end justify-center ">
                            <h3 className="text-white p-10 uppercase text-center text-4xl">{creation.title}</h3>   
                        </div>
                    </div>
                ))}
                {creations.map((creation) => (
                    <div key={creation.id} className="lg:hidden relative group">
                        <img src={`/mobile/${creation.img}`} alt={creation.title} className="w-full h-auto" />
                        <div className="absolute bottom-0 flex items-starts justify-start ">
                            <h3 className="text-white p-4 w-[200px] lg:p-10 uppercase text-left text-2xl">{creation.title}</h3>   
                        </div>
                    </div>
                ))}
                <button className="lg:hidden border-2 uppercase mx-auto mb-10 w-1/2 border-black px-6 py-2 font-bold hover:text-white hover:bg-black cursor-pointer">See All</button>
            
            </div>

        </section>    
    )
}