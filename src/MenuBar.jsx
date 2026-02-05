import H1component from "./h1-component";

function MenuBar() {
  function tp() {
    console.log("hoo");
  }
  return (
    <div className="flex justify-end w-screen h-screen ">
      <div className="bg-[#3b6fd8]  w-1/2 lg:w-1/4  h-full text-white text-xl p-8 gap-4 flex font-bold flex-col ">
        <H1component />
        <p onClick={tp}>Dashboard</p>
        <p>Monthly Report</p>
        <p>Add Member</p>
        <p>Delete Member</p>
        <p>Setting</p>
        <p>Log In</p>
      </div>
    </div>
  );
}
export default MenuBar;
