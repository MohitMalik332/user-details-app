import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch("https://randomuser.me/api/?results=12");
      const data = await response.json();
      setUsers(data.results);

    }catch(err){
      console.error(err);
    }
  }


  return (
    <div>
      <h1>Users List</h1>

      {
        users.map((user, index) => (
          <div
            key={index}
            onClick={() => navigate(`/user/${index}`)}
            style={{ cursor: "pointer", border: "1px solid black", margin: "10px", padding: "10px" }}
          >
            <img src={user.picture.medium} />
            <h3>{user.name.first}</h3>
          </div>
        ))
      }
    </div>
  )

}

export default Home;