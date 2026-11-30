import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Navbar } from "react-bootstrap";

import UserForm from "./assets/components/UserForm";
import UserTable from "./assets/components/UserTable";
import SearchSort from "./assets/components/SearchSort";
import PaginationBlock from "./assets/components/PaginatiomBlock";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users"));
    if (savedUsers) {
      setUsers(savedUsers);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const saveUser = (user) => {
    if (editUser) {
      setUsers(
        users.map((item) =>
          item.id === editUser.id ? { ...user, id: editUser.id } : item,
        ),
      );

      setEditUser(null);
    } else {
      const newUser = {
        ...user,
        id: Date.now(),
      };
      setUsers([...users, newUser]);
    }
  };

  const deleteUser = (id) => {
    if (window.confirm("Do you Want to Delete This Record?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const editRecord = (user) => {
    setEditUser(user);
  };

  let filteredUsers = users.filter((user) => {
    const value = search.toLowerCase();

    return (
      user.name.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value) ||
      user.phone.includes(value) ||
      user.gender.toLowerCase().includes(value) ||
      user.city.toLowerCase().includes(value)
    );
  });

  if (sort) {
    filteredUsers.sort((a, b) => {
      if (a[sort] < b[sort]) return -1;
      if (a[sort] > b[sort]) return 1;
      return 0;
    });
  }

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand className="text-center fw-800 fs-3 w-100">User Form</Navbar.Brand>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <UserForm
          onSave={saveUser}
          editUser={editUser}
          onCancel={() => setEditUser(null)}
        />
        <hr />
        <SearchSort
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
          setCurrentPage={setCurrentPage}
        />
        <UserTable
          users={currentUsers}
          onDelete={deleteUser}
          onEdit={editRecord}
        />
        <PaginationBlock
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </Container>
    </>
  );
}

export default App;