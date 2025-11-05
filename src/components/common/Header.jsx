'use client';
import { useState } from "react";

// LINK, IMAGE FROM NEXT
import Link from "next/link";
import Image from "next/image";

// STATIC LINKS
import { headerLinks } from "@/constants/headerLinks";

// REACT ICONS
import { IoMenu } from "react-icons/io5";

export default function Header(){
    const [active, setActive] = useState(false);
    return <>
    <header
        className="w-full fixed top-3"
    >
        <div 
            className="container"
        >
            <div 
                className="w-full max-w-[1000px] hidden lg:flex items-center justify-between px-2.5 rounded-[20px] mx-auto desktop-header"
            >
                <Link 
                    href={"/"} 
                    aria-label="site-logo"
                >
                    <Image 
                        src={"/assets/images/zypto-small.svg"} 
                        alt="zypto-logo" 
                        width={97} 
                        height={40} 
                    />
                </Link>
                <ul
                    className="flex items-center justify-center gap-[22px]"
                >
                    {headerLinks.map((link) => {
                        return <li 
                                    key={link.id}
                                    className="flex items-center justify-center py-2.5 cursor-pointer relative group"
                                >
                            {
                                link.img && 
                                <Link 
                                    href={"/"} 
                                    aria-label="home-link"
                                    className="text-white font-medium transition-all duration-200 ease-in group-hover:opacity-70"
                                >
                                    {link.img}
                                </Link>
                            }
                            {
                                link.name && 
                                <Link 
                                    href={"/"} 
                                    aria-label={link.name}
                                    className="text-sm font-medium text-white transition-all duration-200 ease-in group-hover:opacity-70"
                                >
                                    {link.name}
                                </Link>
                            }
                            {
                                link.subMenu && 
                                <ul 
                                    className="w-60 bg-white py-2.5 border-t-[3px] border-t-[#8abfb8] rounded-[15px]  shadow-[0_2px_5px_rgba(0,0,0,.1)] absolute top-full left-0 invisible opacity-0 transition-all duration-200 ease-in group-hover:visible group-hover:opacity-100"
                                >
                                    {link.subMenu.map((subLink) =>{
                                        return <li 
                                                    key={subLink.id}
                                                    className="px-2.5"
                                                >
                                            <Link 
                                                href={"/"} 
                                                aria-label={subLink.name}
                                                className="w-full block text-sm font-medium leading-7 text-[#7f7f7f] py-1.5 px-5 transition-all duration-[0.4s] ease-in hover:bg-[rgba(0,0,0,.03)] hover:opacity-70"
                                            >
                                                {subLink.name}
                                            </Link>
                                        </li>
                                    })}
                                </ul>
                            }
                        </li>
                    })}
                </ul>
                <ul
                    className="flex items-center justify-center [&_a]:text-xs [&_a]:font-semibold [&_a]:text-black [&_a]:bg-[#8bff95] [&_a]:py-1.5 [&_a]:px-3.5 [&_a]:rounded-[34px] [&_a]:first:bg-[#08e383] [&_a]:first:mr-3"
                >
                    <li>
                        <Link 
                            href={"/"} 
                            aria-label="download-app"
                        >
                            Download App
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={"/"} 
                            aria-label="log-in"
                        >
                            Log In
                        </Link>
                    </li>
                </ul>
            </div>
            <div
                className="w-full max-w-[745px] flex lg:hidden items-center justify-end mx-auto relative mobile-header"
            >
                <button 
                    onClick={() => setActive(!active)}
                    className="text-[42px] text-[#8bff95] mr-[10px]"
                >
                    <IoMenu />
                </button>   
                {active && 
                <ul
                    className="w-[calc(100%-20px)] max-h-[80vh] bg-[#eaeaea] p-[15px] sm:p-[5%] border-t-[3px] border-t-[#b2e5d9] mx-2.5 overflow-y-scroll absolute right-0 top-full [&_a]:block [&_a]:text-sm [&_a]:text-[#666] [&_a]:leading-[18px] sm:[&_a]:leading-[26px] [&_a]:py-2.5 [&_a]:px-[5%] [&_a]:border-b [&_a]:border-b-[rgba(0,0,0,.03)]"
                >
                    {headerLinks.map((link) => {
                        return <li 
                                    key={link.id}
                                >
                            {
                                link.img && 
                                <Link 
                                    href={"/"} 
                                    aria-label="home-link"
                                    className="h-[39px] sm:h-[46px] flex! items-center"
                                >
                                    {link.img}
                                </Link>
                            }
                            {
                                link.name && 
                                <Link 
                                    href={"/"} 
                                    aria-label={link.name}
                                    className="font-bold bg-[rgba(0,0,0,.03)]"
                                >
                                    {link.name}
                                </Link>
                            }
                            {
                                link.subMenu && 
                                <ul
                                    className="sm:pl-[5%]"
                                >
                                    {link.subMenu.map((subLink) =>{
                                        return <li 
                                                    key={subLink.id}
                                                >
                                            <Link 
                                                href={"/"} 
                                                aria-label={subLink.name}
                                            >
                                                {subLink.name}
                                            </Link>
                                        </li>
                                    })}
                                </ul>
                            }
                        </li>
                    })}
                </ul>
                }
            </div>
        </div>
    </header>
    </>
}