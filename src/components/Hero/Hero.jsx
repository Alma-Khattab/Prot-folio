import './Hero.css'

const Hero = ({img1 , img2 , img3 , img4 , text , title , btn ,textDef}) => {
    const handleDownload = () => {
    fetch('/path/to/your/file.pdf')
        .then(response => {
            if (response.ok) {
                return response.blob();
            }
            throw new Error('Network response was not ok.');
        })
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = 'file.pdf'; // اسم الملف الذي سيتم تحميله
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
        })
        .catch(error => console.error('There was a problem with the download:', error));
};
    return (
        <div id='home' className="relative px-4 sm:px-8 md:px-16 lg:px-20 pt-[100px] md:pt-[150px] pb-20 max-w-full overflow-hidden">
        <img src={img1} alt="Image 1" className="absolute bottom-0 right-0 w-dvw top-[191px]"  />
        <img src={img2} alt="Image 2" className="absolute bottom-0 right-0 pr-[70px] top-44"/>
        <img src={img3} alt="Image 3" className="absolute bottom-0 right-0 pr-[70px] top-[162px]" />
        <img src={img4} alt="Image 4" className="absolute bottom-0 right-0 pr-[111px] h-[444px] top-[130px]" />
        
        <div className="w-full md:w-5/12 relative z-10 pt-30  text-center md:text-left">
        <div  className="color absolute inset-0 z-0 hidden sm:block rounded-lg dark:block dark:bg-[radial-gradient(circle,_white_30%,_#002147_100%)]">
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold relative z-10 mb-4"><span className='font-normal'>{textDef}</span>{text}</h1>       
        <p className="text-base sm:text-lg text-gray-500 mb-8 max-w-md relative z-10">{title}</p>
        <a href='/assets/img/cv.pdf' download>
        <button onClick={handleDownload} className="w-36 sm:w-40 h-12 text-black bg-white rounded-md font-semibold relative z-10 cursor-pointer shadow-md hover:bg-gray-100 transition">{btn}</button>
        </a>
        </div>
        <div class="dashed"></div>
    </div>
    )
}

export default Hero
