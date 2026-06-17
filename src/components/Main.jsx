import img1 from '../images/img_1.png'
import img2 from '../images/img_2.png'
import img3 from '../images/img_3.png'
import img4 from '../images/img_4.png'
import me from '../images/ularka.png'
import {useState} from "react";
import {useEffect} from "react";

const btns = [
    {
        id:1,
        img:img1,
    },
    {
        id:2,
        img:img2,
    },
    {
        id:3,
        img:img3,
    },
    {
        id:4,
        img:img4,
    }
]


export const Main = () => {


    const [projects, setProjects] = useState(0)
    const [participants, setParticipants] = useState(0);
    const [ years, setYears ] = useState(0);



    useEffect(() => {
        let p = 0;
        let u = 0;
        let y = 0;

        const timer = setInterval(() => {

            if ( p < 100) p += 1;
            if ( u < 123 ) u += 1;
            if ( y < 30 ) y += 1;

            setProjects(p);
            setParticipants(u)
            setYears(y)

            if ( p >= 100 && u === 2000 && y >= 30   ) {
                clearInterval(timer);
            }

        }, 30)

        return () => clearInterval(timer);

    }, [  ])

    return (
        <section id="home" className=" w-[1520px] h-[854px]  mx-auto mt-[113px]">
            <div className=" w-[1380px] h-[781px] flex items-center justify-center w-full">
                <div className="w-[800px] h-[568px]">
                    <span data-aos="fade-left" data-aos-duration="1000" className=" cursor-pointer hover:text-[#FD6F00] transition-colors duration-300 h-auto font-semibold text-[34px] text-gray-500 mb-[10px]">Hi i am</span>
                    <h2 data-aos="fade-right" data-aos-duration="1000" className="  cursor-pointer hover:text-[#FD6F00] translate-y-[10px] transition-colors translate duration-300  h-auto text-gray-500 font-bold text-[58px] mb-[24px]">Mateev Ular</h2>
                    <h1 data-aos="fade-right" data-aos-duration="1400" className=" cursor-pointer w-auto text-[#FD6F00] text-[70px] font-semibold mb-[43px]">FRONTEND DEVELOPER</h1>
                    <div className="w-[220px] h-[56px] flex gap-[20px] mb-[61px]" data-aos="fade-up" data-aos-duration="1500">
                        {
                            btns.map(btn => (
                                <div  key={btn?.id}>
                                    <img src={btn?.img} alt={btn?.id}/>
                                </div>
                            ))
                        }
                    </div>
                    <div className=" w-auto h-[48px] flex items-center gap-[24px] mb-[61px]" data-aos="fade-up" data-aos-duration="1500">
                        <button className=" hover:scale-110
                         cursor-pointer
                         rounded-[10px]
                         bg-[#FD6F00]
                         w-[141px]
                         h-[43px]
                         text-[18px]
                         font-bold
                         text-[#fff]">Hire Me</button>
                        <button className=" cursor-pointer hover:scale-110     transition-transform     transition-transformcursor-pointer w-[209px] h-[48px] border border-1 text-[#fff] rounded-[10px]">Downlead CV </button>
                    </div>

                    <div className=" w-[534px] p-[24px] flex items-center gap-[24px]" data-aos="fade-up" data-aos-duration="1500">
                        <div className=" w-[114px] h-[77px] ">
                            <span className="text-[#FD6F00] font-bold text-[24px] ">{projects}+</span>
                            <h2 className=" text-gray-500 font-bold text-[20px] ">Experiences</h2>
                        </div>
                        <div className="w-[2px] h-[100px] bg-gray-500"></div>
                        <div className=" w-[120px] h-[77px] ">
                            <span className="text-[#FD6F00] font-bold text-[24px] ">{participants}+</span>
                            <h2 className=" text-gray-500 font-bold text-[20px] ">Project done</h2>
                        </div>
                        <div className="w-[2px] h-[100px] bg-gray-500"></div>
                        <div className=" w-[140px] h-[77px] ">
                            <span className="text-[#FD6F00] font-bold text-[24px] ">{years}+</span>
                            <h2 className=" text-gray-500 font-bold text-[20px] ">Happy Clients</h2>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-left" data-aos-duration='1000' className=" w-[590px] h-[590px] rounded-full bg-gray-500  flex items-center justify-center  ">
                    <img onClick={() => window.location.href = 'https://t.me/uu_mrts'} data-aos="fade-up" data-aos-duration='1400' className=" w-[535px] mb-[200px] rounded-full cursor-pointer" src={me} alt="me"/>
                </div>
            </div>
        </section>
    )
}