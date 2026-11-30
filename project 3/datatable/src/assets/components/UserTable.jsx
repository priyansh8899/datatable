import { Table, Button, Badge } from "react-bootstrap";

function UserTable({ users, onDelete, onEdit }) {
  return (
    <div className="mt-4">
      <h3>User Records</h3>

      <Table responsive>
        <thead>
          <tr className="table-dark text-center">
            <th>ID</th>
            <th>Customer Name</th>
            <th>Email Address</th>
            <th>Password</th>
            <th>Phone Number</th>
            <th>Gender</th>
            <th>Customer Type</th>
            <th>City</th>
            <th>State</th>
            <th>Country</th>
            <th>Skills</th>
            <th>Interests</th>
            <th>Date of Birth</th>
            <th>Registration Date</th>
            <th>Address</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {users.length === 0 ? (
            <tr>
              <td colSpan="17" className="text-center">
                No Records Found
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.phone}</td>
                <td>{user.gender}</td>
                <td>{user.customerType}</td>
                <td>{user.city}</td>
                <td>{user.state}</td>
                <td>{user.country}</td>
                <td>
                  {(user.skills || []).map((skill) => (
                    <Badge bg="info" className="me-1" key={skill}>
                      {skill}
                    </Badge>
                  ))}
                </td>
                <td>
                  {(user.interests || []).map((interest) => (
                    <Badge bg="secondary" className="me-1" key={interest}>
                      {interest}
                    </Badge>
                  ))}
                </td>
                <td>{user.dob}</td>
                <td>{user.registrationDate}</td>
                <td>{user.address}</td>
                <td>
                  {user.status && (
                    <Badge bg={user.status === "Active" ? "success" : "danger"}>
                      {user.status}
                    </Badge>
                  )}
                </td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => onEdit(user)}
                    className="me-2">
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(user.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
}

export default UserTable;