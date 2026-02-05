import MessNav from "./messNav";
import Cards from "./cards.jsx";
import AddMember from "./addMember.jsx";
import Members from "./members.jsx";
import Footer from "./footer.jsx";
import NewMemberAdd from "./NewMemberAdd.jsx";

function Home() {
  const initMembers = [
    {
      srNo: 1,
      name: "sanjay chavan",
      contactNo: "9876543210",
      joiningDate: "2024-01-10",
      expiryDate: "2024-02-10",
    },
    {
      srNo: 2,
      name: "parmeshwar gaikwad",
      contactNo: "9823456712",
      joiningDate: "2024-02-05",
      expiryDate: "2024-03-05",
    },
    {
      srNo: 3,
      name: "Anand Patil",
      contactNo: "9898765432",
      joiningDate: "2024-03-01",
      expiryDate: "2024-04-01",
    },
    {
      srNo: 4,
      name: "Bandu Vasekar",
      contactNo: "9765432189",
      joiningDate: "2024-01-20",
      expiryDate: "2024-02-20",
    },
    {
      srNo: 5,
      name: "Bharat Jagtap",
      contactNo: "9812345678",
      joiningDate: "2024-04-15",
      expiryDate: "2024-05-15",
    },
    {
      srNo: 6,
      name: "sunil diwan",
      contactNo: "9900123456",
      joiningDate: "2024-05-01",
      expiryDate: "2024-06-01",
    },
    {
      srNo: 7,
      name: "sm kulkarni",
      contactNo: "9887766554",
      joiningDate: "2024-03-18",
      expiryDate: "2024-04-18",
    },
    {
      srNo: 8,
      name: "sandip chavan",
      contactNo: "9870012345",
      joiningDate: "2024-02-25",
      expiryDate: "2024-03-25",
    },
    {
      srNo: 9,
      name: "rupesh kandalkar",
      contactNo: "9753124680",
      joiningDate: "2024-06-10",
      expiryDate: "2024-07-10",
    },
    {
      srNo: 10,
      name: "vishwas chavan",
      contactNo: "9834567890",
      joiningDate: "2024-01-05",
      expiryDate: "2024-02-05",
    },
  ];

  const arr = [
    {
      name: "total members",
      numbers: members.length,
      bgColor: "#2563EB",
    },
    {
      name: "present today",
      numbers: 5,
      bgColor: "#22C55E",
    },
    {
      name: "absent today",
      numbers: "7",
      bgColor: "#7fa0c1",
    },
    {
      name: "expiring soon",
      numbers: "5",
      bgColor: "#F59E0B",
    },

    {
      name: "expired",
      numbers: "3",
      bgColor: "#EF4444",
    },
  ];

  const [members, setMembers] = useState([]);

  function onSubmit(inputDate, inputContact, inputName) {
    const newMember = [
      ...initMembers,
      {
        srNo: initMembers.lenght + 1,
        name: inputName,
        contactNo: inputContact,
        joiningDate: inputDate,
        expiryDate: onemonth,
      },
    ];
  }
  return (
    <>
      <MessNav />
      <Cards data={arr} />
      <Members data={members} />
      <Footer />
      <NewMemberAdd onSubmit={onSubmit} />
    </>
  );
}
export default Home;
