import { useParams } from "react-router-dom";


function UserDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>User Details</h1>
      <h3>User ID : {id}</h3>
    </div>
  )
}

export default UserDetails;