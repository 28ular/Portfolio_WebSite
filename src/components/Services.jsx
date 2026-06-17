import img from '../images/Combined-Shape.png'

const skils = [
    {
        id: 1,
        title: 'Frontend Development',
        about: 'Building responsive and modern web interfaces using React, JavaScript and TypeScript with clean and scalable code architecture.',
        imgs: img
    },
    {
        id: 2,
        title: 'React Development',
        about: 'Creating fast and interactive single-page applications using React, hooks, component-based architecture and state management.',
        imgs: img
    },
    {
        id: 3,
        title: 'UI Development',
        about: 'Turning Figma designs into pixel-perfect, responsive interfaces using HTML, CSS, Tailwind and modern UI practices.',
        imgs: img
    },
    {
        id: 4,
        title: 'JavaScript Logic',
        about: 'Writing clean JavaScript logic for dynamic UI behavior, API integration, and interactive web features.',
        imgs: img
    },
    {
        id: 5,
        title: 'TypeScript',
        about: 'Developing safer and more maintainable applications with TypeScript, improving code quality and scalability.',
        imgs: img
    },
    {
        id: 6,
        title: 'Performance & Optimization',
        about: 'Optimizing web applications for speed, performance, and better user experience across all devices.',
        imgs: img
    },
]

export const Services = () => {
    return (
        <section
            id="services"
            className="w-[1520px] h-[854px] mx-auto mt-[113px]"
        >
            <div className="w-[1420px] h-[862px] mx-auto">

                <div className="w-[805px] mx-auto flex flex-col items-center gap-[12px]">
                    <h1 className="text-white font-bold text-[42px]">
                        My Skills
                    </h1>
                    <p className="text-gray-500 text-[18px] text-center leading-[28px]">
                        Frontend developer focused on building modern, responsive and high-performance web applications using React, TypeScript and clean UI practices.
                    </p>
                </div>

                <div className="h-[684px] grid grid-cols-3 gap-[24px] mt-[60px]">

                    {skils.map((skil) => (
                        <div
                            data-aos="fade-up"
                            key={skil.id}
                            className="
                                w-[450px]
                                h-[322px]
                                bg-[#1A1A1A]
                                border
                                border-[#2A2A2A]
                                rounded-[20px]
                                p-[34px]
                                flex
                                flex-col
                                items-center
                                gap-[24px]
                                transition-all
                                duration-300
                                hover:border-orange-500
                            "
                        >
                            <div className="flex flex-col items-center gap-[14px]">
                                <img src={skil.imgs} alt="" className="w-[48px] h-[48px]" />

                                <h1 className="font-bold text-[26px] text-orange-500">
                                    {skil.title}
                                </h1>
                            </div>

                            <div className="text-center px-[10px]" data-aos="fade-up">
                                <p className="text-gray-400 text-[16px] leading-[26px]">
                                    {skil.about}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    )
}