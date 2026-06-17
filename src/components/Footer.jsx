import img1 from '../images/img_1.png'
import img2 from '../images/img_2.png'
import img3 from '../images/img_3.png'
import img4 from '../images/img_4.png'

const btns = [
    { id: 1, img: img1 },
    { id: 2, img: img2 },
    { id: 3, img: img3 },
    { id: 4, img: img4 }
]

const links = [
    { title: 'Home', link: '#home' },
    { title: 'Services', link: '#services' },
    { title: 'About me', link: '#about' },
    { title: 'Portfolio', link: '#portfolio' },
    { title: 'Contact me', link: '#contactme' }
]

export const Footer = () => {
    return (
      <>

          <div className="w-full mt-[200px] py-[80px] " data-aos="fade-up" data-aos-duration='1000'>

              {/* LOGO + LINKS */}
              <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-[40px]">

                  <h1 className="text-[#FA6E00] font-bold text-[40px] hover:scale-110 transition-transform duration-300 cursor-pointer">
                      LOGO
                  </h1>

                  <ul className="flex gap-[40px] text-gray-400 text-[18px]">
                      {links?.map((link) => (
                          <li key={link?.link}>
                              <a
                                  href={link?.link}
                                  className="hover:text-[#FA6E00] hover:scale-105 transition-all duration-300"
                              >
                                  {link?.title}
                              </a>
                          </li>
                      ))}
                  </ul>
              </div>

              {/* SOCIAL */}
              <div className="mt-[60px] flex flex-col items-center gap-[30px]">

                  <div className="flex gap-[25px]">
                      {btns.map((i) => (
                          <div
                              key={i?.id}
                              className="w-[55px] h-[55px] flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-[#FA6E00] transition-all duration-300 cursor-pointer hover:scale-110"
                          >
                              <img src={i?.img} alt="" className="w-[28px] h-[28px]" />
                          </div>
                      ))}
                  </div>

                  {/* CONTACTS */}
                  <div className="flex flex-col items-center gap-[10px] text-gray-400 text-[18px]">

                      <div className="flex items-center gap-[10px] hover:text-[#FA6E00] transition-colors duration-300 cursor-pointer">
                          📧
                          <span>ularmateev27@gmail.com</span>
                      </div>

                      <div className="flex items-center gap-[10px] hover:text-[#FA6E00] transition-colors duration-300 cursor-pointer">
                          📱
                          <span>+996 148 867 695</span>
                      </div>

                  </div>

              </div>
              {/* bottom line */}
          </div>

          <div className=" w-full flex items-center p-[40px] justify-center bg-[#0f0f0f] ">
              <div className=" text-center text-gray-600 text-[14px]">
                  © 2026 Mateev Ular. All rights reserved.
              </div>
          </div>

      </>

    )
}