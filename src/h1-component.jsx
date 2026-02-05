import messLogo from "./assets/messLogo.png";
// import "./h1.css";

function H1component() {
  return (
    <img
      id="img"
      className="w-20 object-cover active:scale-150  cursor-pointer"
      src={messLogo}
      alt="Mess Logo"
    />
  );
}
export default H1component;
