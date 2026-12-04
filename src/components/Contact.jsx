import MessNav from "./messNav";
import contact from "../assets/contact.avif";
import { IoMdCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import Footer from "./footer";
import { RiContactsLine } from "react-icons/ri";
import { useMessData } from "../context/useMessData.js";

const Contact = () => {
  const { settings } = useMessData();
  return (
    <>
      <MessNav />
      <div className="m-0 p-0 bg-amber-900">
        <div className="p-4 sm:p-6 bg-purple-200">
          <h1 className="text-black font-extrabold text-2xl sm:text-4xl flex gap-2 items-center pt-4 sm:pt-8">
            Get in touch <RiContactsLine />
          </h1>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col gap-4 sm:gap-6">
              <div className="flex gap-4">
                <IoMdCall className="text-3xl sm:text-5xl" />{" "}
                <span className="text-xl sm:text-3xl break-all">+91-{settings?.supportPhone || "8624982448"}</span>
              </div>
              <div className="flex gap-4">
                <MdEmail className="text-3xl sm:text-5xl" />{" "}
                <span className="text-base sm:text-2xl break-all"> pavanrajepatil03@gmail.com</span>
              </div>{" "}
            </div>

            <div className="mt-2 lg:mt-6 w-full lg:w-auto">
              <img
                src={contact}
                alt="contact img"
                className="object-cover h-[35vh] sm:h-[45vh] lg:h-[60vh] w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
