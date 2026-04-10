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
    <div className="home-container">
    <h1 className="heading">User Directory</h1>

    <div className="users">
      {users.map((user, index) => (
        <div
          className="card"
          key={index}
          onClick={() => navigate(`/user/${index}`, { state: user })}
        >
          <img src={user.picture.large} alt="user" />
          <h3>{user.name.first} {user.name.last}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  </div>
  )

}

export default Home;