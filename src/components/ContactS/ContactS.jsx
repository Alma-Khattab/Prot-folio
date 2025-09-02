

const ContactS = ({text , title , titleS , image , desc , tele , desc2 , tele2 , desc3 , tele3 ,btn , image2 , image3}) => {
    return (
        <div id="contactS" className="p-5 md:pl-[70px] md:pr-[70px] md:pt-[94px] md:pb-[94px]">
        <p className="font-medium text-[20px] text-blue-400 pb-3">{text}</p>
        <h1 className="font-semibold text-[40px] text-black pb-[56px]">{title}<span className="text-blue-400">{titleS}</span></h1>
        <div className="flex flex-col md:flex-row gap-10 md:gap-[212px] justify-around">
            <div >
                <div className="flex gap-5 pb-[72px]">
                    <button className="bg-blue-400 rounded-[8px] w-[61px] h-[56px] text-3xl flex items-center justify-center text-white">{image}</button>
                    <div>
                        <p className="pb-[10px] font-normal text-[16px] text-gray-400">{desc}</p>
                        <p className="font-medium text-[16px] text-black">{tele}</p>
                    </div>
                </div>

                <div className="flex gap-5 pb-[72px]">
                    <button className="bg-blue-400 rounded-[8px] w-[61px] h-[56px] text-3xl flex items-center justify-center text-white">{image2}</button>
                    <div>
                        <p className="pb-[10px] font-normal text-[16px] text-gray-400">{desc2}</p>
                        <p className="font-medium text-[16px] text-black">{tele2}</p>
                    </div>
                </div>


                <div className="flex gap-5 pb-[72px]">
                    <button className="bg-blue-400 rounded-[8px] w-[61px] h-[56px] text-3xl flex items-center justify-center text-white">{image3}</button>
                    <div>
                        <p className="pb-[10px] font-normal text-[16px] text-gray-400">{desc3}</p>
                        <p className="font-medium text-[16px] text-black">{tele3}</p>
                    </div>
                </div>

            </div>
            <div>
                <div className="flex flex-col md:flex-row gap-5 pb-6"> 
                    <input type="text" placeholder="Full name" className="w-full max-w-[375px] md:w-[375px] h-[56px] rounded-[8px] border text-gray-400 pl-[26px]"/>
                    <input type="text" placeholder="Your email" className="w-full max-w-[375px] md:w-[375px] h-[56px] rounded-[8px] border text-gray-400 pl-[26px]"/>
                </div>
                <input type="text" placeholder="Phone number"className="w-full max-w-[777px] md:w-[777px] h-[56px] rounded-[8px] border text-gray-400 pl-[26px]"/>
                <input type="text" placeholder="Message" className="w-full max-w-[777px] md:w-[777px] h-[170px] rounded-[8px] border text-gray-400 pl-[26px] mt-[24px]"/>
            </div>
        </div>
        <button className="w-[200px] h-[50px] rounded-[8px] bg-blue-400 text-white pt-[5px] mx-auto md:ml-[480px] mt-6">{btn}</button>
        </div>
    )
}

export default ContactS
