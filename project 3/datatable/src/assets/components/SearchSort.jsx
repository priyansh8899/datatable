import { Form, Row, Col } from "react-bootstrap";

function SearchSort({ search, setSearch, sort, setSort, setCurrentPage }) {
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e) => {
    setSort(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="mt-4">
      <h3>Search and Sort</h3>
      <Row>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Search</Form.Label>
            <Form.Control
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search by name, email, phone..."
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Sort By</Form.Label>
            <Form.Select value={sort} onChange={handleSort}>
              <option value="">Select Sorting</option>
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="gender">Gender</option>
              <option value="city">City</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}

export default SearchSort;