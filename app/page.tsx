"use client";

import NavDrawer from "@/components/common/navdrawer";
import { usePathname } from "next/navigation";
import { EncryptedText } from "@/utils/encrypted-text";
import Link from "next/link";

export default function Home() {
  const pathname = usePathname();

  return (
    <NavDrawer pageTitle={pathname}>
      <main className="flex flex-col h-full justify-center items-center">
        <div className=" flex self-start">
          <p>
            {" "}
            <EncryptedText text="hey welcome to my site :)" />{" "}
          </p>
          <p className="animate-[pulse_01s_infinite] keyframe-[pulse_100%]">
            {" "}
            |
          </p>
        </div>

        <div
          className=" 
            
            grid h-full min-h-0  min-w-0 gap-x-10 gap-y-2
            grid-cols-2 grid-rows-2
            md:grid-cols-3 md:grid-rows-[2fr_1fr] md:gap-x-2
            
            place-items-center
            overflow-hidden 
        "
        >
          {["comics", "novels", "art"].map((label) => (
            <div
              key={label}
              className="h-full w-full relative justify-center group  px-5 py-5"
            >
              <div
                className="
                opacity-0 group-hover:opacity-100 transition duration-500
                absolute z-10 bottom-0 left-0
                font-sans text-5xl text-primary 
                 text-shadow-glow my-[5] mx-2"
              >
                L
              </div>
              <div
                className="
                opacity-0 group-hover:opacity-100 transition duration-500 
                absolute right-0 z-10 
                font-sans text-5xl text-primary 
                -scale-y-100 -scale-x-100 text-shadow-glow my-[-10] mx-2"
              >
                L
              </div>

              <div
                className="
               stack max-h-full h-full aspect-3/4 
               max-w-full w-dull justify-center"
              >
                <Link href={`\\${label}`}></Link>
                <div className="border-base-200 card bg-neutral border justify-center rounded-b-none opacity-100">
                  {label}
                </div>
                <div className="border-base-content card bg-base-200 my-5 mx-5" />
              </div>
            </div>
          ))}

          <div
            className=" 
                  stack h-full max-w-full aspect-3/4 
                  md:col-span-3 md:justify-self-center"
          >
            <div className="border-base-200 card bg-neutral border justify-center p-2">
              animations
            </div>
            <div className="border-base-content card bg-base-200 px-10" />
          </div>
        </div>
      </main>
    </NavDrawer>
  );
}
