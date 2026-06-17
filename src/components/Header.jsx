const links = [
    {
        title: "Home",
        link: "#home",
    },
    {
        title: "Services",
        link: "#services",
    },
    {
        title: "About me",
        link: "#about",
    },
    {
        title: "Portfolio",
        link: "#portfolio",
    },
    {
        title: "Contact me",
        link: "#contactme",
    },
];

export const Header = () => {
    return (
        <div className="w-full h-[43px] left-[65px] mt-[57px] flex items-center justify-center min-h-[43px]">
            <div className="flex items-center justify-between gap-[200px]">

                {/* LOGO */}
                <div className="flex items-center w-[80px] h-[39px] flex-col">
                    <h1 className="text-[#FA6E00] font-bold text-[30px]">
                        LOGO
                    </h1>
                </div>

                {/* NAV LINKS */}
                <ul className="w-[653px] h-[24px] flex items-center justify-between">
                    {links?.map((link) => (
                        <li
                            key={link?.link}
                            className="max-w-[108px] w-auto h-[24px]"
                        >
                            <a
                                href={link?.link}
                                className="text-gray-500 hover:text-[#FD6F00] transition-colors duration-300"
                            >
                                {link?.title}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* BUTTON */}
                <button className="cursor-pointer rounded-[10px] bg-[#FD6F00] w-[141px] h-[43px] text-[18px] font-bold text-[#fff] hover:scale-105 transition-transform duration-300">
                    Hire Me
                </button>

            </div>
        </div>
    );
};