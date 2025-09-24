export default function NavLinks() {
    const links = ["About", "Careers", "Events", "Products", "Support"];
  return (    
    <nav>
        <ul className="flex flex-col my-[50%] lg:my-0 lg:flex-row gap-6 lg:gap-8 text-white lg:font-alata">
            {links.map((link) => (
                <li key={link} className="lg:hover:border-b-2 cursor-pointer lg:capitalize uppercase lg:px-0 px-10">{link}</li>
            ))}            
        </ul>
    </nav>
  )
}