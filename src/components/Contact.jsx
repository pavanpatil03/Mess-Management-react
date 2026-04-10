import MessNav from "./messNav";
import contact from "../assets/contact.avif";
import { IoMdCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import Footer from "./footer";
import { RiContactsLine } from "react-icons/ri";

const Contact = () => {
  return (
    <>
      <MessNav />
      <div className="m-0 p-0 bg-amber-900">
        <div className="p-4 bg-purple-200 ">
          <h1 className="text-black font-extrabold text-4xl flex gap-2 items-center pt-8">
            Get in touch <RiContactsLine />
          </h1>
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-6 ">
              <div className="flex gap-4">
                <IoMdCall className="text-5xl" />{" "}
                <span className="text-4xl">+91-8624982448</span>
              </div>
              <div className="flex gap-4">
                <MdEmail className="text-5xl" />{" "}
                <span className="text-4xl"> pavanrajepatil03@gmail.com</span>
              </div>{" "}
            </div>

            <div className=" mt-6">
              <img
                src={contact}
                alt="contact img"
                className=" object-cover h-[60vh]"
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
