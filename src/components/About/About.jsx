
import { useState } from 'react';
import './About.css'
const About = ({image , text , title ,text2 ,text3 ,text4 , text5}) => {
    // const [isDarkMode, setIsDarkMode] = useState(false);
    return (
        <div className="flex flex-col md:flex-row  gap-[50px] md:gap-[117px] pl-5 md:pl-[70px] pt-[50px] pr-5 md:pr-[70px]" id='aboutMe'>
        <img src={image} alt="Image 1" />
        <div className="flex flex-col justify-center pr-5 lg:pr-0">
            <h1 className="font-semibold text-3xl md:text-4xl text-black mb-2">{text}</h1>
            <p className="font-normal text-lg text-gray-600 mb-6">{title}</p>
            <div className='flex flex-col gap-[18px]'>
            <div  class="num1" >
                <h2 className="font-semibold text-xl mb-2">{text2}</h2>
                <div class="dev">
                    <div class="devUp">
                        {/* <div class="circle">
                            <img src='/assets/img/Tooltip_Ellipse.png'/>
                        </div> */}
                    </div>
                </div>
            </div>
            
            <div  class="num2">
                <h2 className="font-semibold text-2xl pb-[13px]" >{text3}</h2>
                <div class="dev">
                    <div class="devUp2">
                        {/* <div class="circle2">
                            <img src='/assets/img/Tooltip_Ellipse.png'/>
                        </div> */}
                    </div>
                </div>
            </div>

            <div  class="num3">
                <h2 className="font-semibold text-2xl pb-[13px]" >{text4}</h2>
                <div class="dev">
                    <div class="devUp3">
                        {/* <div class="circle3">
                            <img src='/assets/img/Tooltip_Ellipse.png'/>
                        </div> */}
                    </div>
                </div>
            </div>

            <div  class="num4">
                <h2 className="font-semibold text-2xl pb-[13px]" >{text5}</h2>
                <div class="dev">
                    <div class="devUp4">
                        {/* <div class="circle4">
                            <img src='/assets/img/Tooltip_Ellipse.png'/>
                        </div> */}
                    </div>
                </div>
            </div>
</div>
        </div>

        </div>
        

    )
}


export default About
