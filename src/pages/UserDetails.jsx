import { useLocation, useNavigate, useParams } from "react-router-dom";


function UserDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state;

  if (!user){
    return <h2>No User Data Found...</h2>
  }

  return (
    <div className="details-container">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="details-card">
        <img src={user.picture.large} alt="user" />

        <h2>{user.name.first} {user.name.last}</h2>

        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Country:</strong> {user.location.country}</p>
        <p><strong>City:</strong> {user.location.city}</p>
      </div>
    </div>
  )
}

export default UserDetails;