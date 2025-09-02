
import './Education.css'

const Education = ({title , text  , address , discription1 ,discription2, address2 , image1 ,  image2 , btn}) => {
    const scrollToHero = () => {
    const heroSection = document.getElementById('home');
    if (heroSection) {
        heroSection.scrollIntoView({ behavior: 'smooth' , block: 'start' });
    }
};
    
    return (
        <div id='Education'>
            <p className="font-medium text-[20px] text-blue-400 text-center pt-[125px]">{title}</p>
            <h1 className="font-semibold text-[40px] text-black  text-center pb-[88px]">{text}</h1>
            <img src={image1} alt='Image 1' className='hidden lg:block absolute top-[1415px] right-0 bottom-0'/>
            <img src={image2} alt='Image 2' className='hidden lg:block absolute top-[1800px] left-0 bottom-0'/>
            <div className="flex flex-col md:flex-row pl-[20px] md:pl-[70px] pr-[20px] md:pr-[70px] gap-6 md:gap-[90px] justify-around">
                <div className='flex gap-[47px]' >
                <div class="border-l-dotted">
                    {/* <img src='/assets/img/Frame.png' class="img-start"/>
                    <img src='/assets/img/Frame.png'class="mg-center"/> */}
                </div>
                <div>
                    <div className="pb-[46px] gap-3.5">
                        <h2 className="text-[25px] font-medium">{address}</h2>
                        <p className="font-normal text-[16px] text-gray-500 w-[200px] md:w-[400px]">{discription1}</p>
                    </div>
                    <div className="pb-[46px] gap-3.5">
                        <h2 className="text-[25px] font-medium">{address2}</h2>
                        <p className="font-normal text-[16px] text-gray-500w-[200px] md:w-[400px]">{discription2}</p>
                    </div>
                </div>
                </div>

                <div className='flex gap-[47px]'>
                <div class="border-l-dotted" >
                    {/* <img src='/assets/img/Frame.png' class="img-start"/>
                    <img src='/assets/img/Frame.png'class="mg-center"/> */}
                </div>
                <div>
                    <div className="pb-[46px] gap-3.5">
                        <h2 className="text-[25px] font-medium">{address}</h2>
                        <p className="font-normal text-[16px] text-gray-500 w-[200px] md:w-[400px]">{discription1}</p>
                    </div>
                    <div className="pb-[46px] gap-3.5">
                        <h2 className="text-[25px] font-medium">{address2}</h2>
                        <p className="font-normal text-[16px] text-gray-500 w-[200px] md:w-[400px]">{discription2}</p>
                    </div>
                </div>
                </div>
            </div>
            <button onClick={scrollToHero} className='fixed bottom-5 right-5 bg-blue-400 rounded-[12px] w-[50px] h-[50px] flex items-center justify-center text-white cursor-pointer'>{btn}</button>
        </div>
    )
}

export default Education
