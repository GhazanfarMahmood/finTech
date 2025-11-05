import Image from "next/image";
import Link from "next/link";

export default function HomeBanner(){
    return  <div className="container"> 
            <div 
                className="home-banner rounded-[10px] md:rounded-[25px] mt-1 py-[48px_36px] lg:py-[74px] px-2.5 sm:px-5"
            >
            <div 
                className="w-full max-w-lg flex flex-col lg:flex-row items-center justify-center mx-auto"
            >
                <div>
                    <h2
                        className="w-fit text-base sm:text-[20px] lg:text-[26px] bg-[#42ecac] py-[1px_3px] px-2.5 rounded-[10px] sm:rounded-[20px]"
                    >
                        Live on-chain. Free Your Money.
                    </h2>
                    <Link href={"/"} aria-label="site-logo">
                        <Image src={"/assets/images/zypto-big.webp"} alt="zypto-logo" width={283} height={118} className="w-44 sm:w-[230px] lg:w-auto"/>
                    </Link>
                    <p
                        className="text-base lg:text-[19px] font-medium text-white p-0 sm:py-[10px_6px] mb-3"
                    >Zypto is your all-in-one crypto wallet app and crypto payment gateway, making crypto as spendable as cash.</p>
                    <div className="flex items-center justify-start gap-[5px]">
                        <Image src={"/assets/images/google-play.webp"} alt="google-play" width={200} height={83} />
                        <Image src={"/assets/images/app-store.webp"} alt="app-store" width={200} height={83} />
                    </div>
                </div>
                <div 
                    className="w-full max-w-full lg:max-w-[454px] flex items-center justify-center lg:justify-end flex-none"
                >
                    <Image src={"/assets/images/mobile-card.webp"} alt="mobile" width={295} height={347} />
                </div>
            </div>
        </div>
    </div>
}