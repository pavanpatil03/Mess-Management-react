import Footer from "./footer";
import MessNav from "./messNav";
import about from "../assets/about.avif";
import promise from "../assets/promise.avif";
import { BiAtom } from "react-icons/bi";
import { BiLemon } from "react-icons/bi";
import { BiMeteor } from "react-icons/bi";

export default function About() {
  return (
    <>
      <MessNav />
      <div className="h-full p-4 sm:p-8">
        <h1 className="text-yellow-500 font-extrabold text-2xl sm:text-4xl flex gap-2 items-center ">
          {" "}
          About Us <BiLemon />
        </h1>
        <div className="flex flex-col-reverse lg:flex-row justify-end items-center bg-red-200 p-4 mt-3 rounded-2xl gap-4">
          <div className="mt-2 lg:mt-6 w-full lg:w-[45vw]">
            <h1 className=" text-xl sm:text-2xl text-sky-500 font-bold flex gap-2 items-center">
              {" "}
              Our Motive <BiAtom />
            </h1>
            <p className="text-base sm:text-lg mt-4 ">
              We are here to help the all the Mess owner out there to manage
              there messy mess.You can track the members,their payments and
              expiry dates.Our Mess Management App simplifies hostel and canteen
              operations with effortless meal tracking, automated billing, and
              real-time updates. Designed for mess owners and hostel
              administrator to eliminate chaos, reduce waste, and streamline
              communication. Experience a smarter, organized dining solution
              that puts convenience and efficiency at your fingertips.
            </p>
          </div>

          <div className="flex justify-end h-[30vh] sm:h-[45vh] lg:h-[55vh] w-full lg:w-[50vw] rounded-lg overflow-hidden">
            <img src={about} alt="brokenImage" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-end w-full mt-8 bg-fuchsia-400 p-4 rounded-2xl gap-4">
          <div className="flex h-[30vh] sm:h-[45vh] lg:h-[60vh] w-full lg:w-[50vw] rounded-lg overflow-hidden">
            <img src={promise} alt="brokenImage" />
          </div>
          <div className="mt-2 lg:mt-6 w-full lg:w-[45vw]">
            <h1 className=" text-xl sm:text-2xl text-sky-500 font-bold flex gap-2 items-center">
              {" "}
              Our Promise
              <BiMeteor />
            </h1>
            <p className="text-base sm:text-lg mt-4 ">
              We promise seamless mess management with zero hassle. We deliver
              effortless meal tracking, automated billing, and real-time
              updates. We eliminate chaos, reduce waste, and streamline
              communication. Count on us for unwavering reliability, absolute
              transparency, and a smarter dining experience that prioritizes
              your convenience every single day.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
