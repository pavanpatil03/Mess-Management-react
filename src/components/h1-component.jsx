import messLogo from "../assets/messLogo.png";

function H1component() {
  return (
    <img
      id="img"
      className="w-14 h-14 sm:w-20 object-cover active:scale-110 cursor-pointer"
      src={messLogo}
      alt="Mess Logo"
    />
  );
}
export default H1component;
