import { useEffect, useState } from "react";
import { Form, Button, Card, Row, Col, Alert } from "react-bootstrap";

const initialForm = {
  name: "",
  email: "",
  password: "",
  phone: "",
  gender: "",
  customerType: "",
  city: "",
  state: "",
  country: "",
  skills: [],
  interests: [],
  dob: "",
  registrationDate: "",
  address: "",
  status: "Active",
  terms: false,
};

function UserForm({ onSave, editUser, onCancel }) {
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editUser) {
      setFormData({ ...initialForm, ...editUser });
    } else {
      setFormData(initialForm);
    }
  }, [editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSkillChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        skills: [...formData.skills, value],
      });
    } else {
      setFormData({
        ...formData,
        skills: formData.skills.filter((skill) => skill !== value),
      });
    }
  };

  const handleInterestChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        interests: [...formData.interests, value],
      });
    } else {
      setFormData({
        ...formData,
        interests: formData.interests.filter((item) => item !== value),
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!editUser && !formData.password) {
      newErrors.password = "Password is required";
    } else if (!editUser && formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must contain exactly 10 digits";
    }

    if (!formData.gender) {
      newErrors.gender = "Select gender";
    }

    if (!formData.city) {
      newErrors.city = "Select city";
    }

    if (formData.skills.length === 0) {
      newErrors.skills = "Select at least one skill";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSave(formData);

    setFormData(initialForm);

    setErrors({});
  };

  return (
    <Card className="p-4 shadow">
      <h3 className="mb-4 text-center">
        {editUser ? "Update User" : "Registration Form"}
      </h3>

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Customer Name</Form.Label>

              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
              />

              {errors.name && (
                <Alert variant="danger" className="mt-2">
                  {errors.name}
                </Alert>
              )}
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>

              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />

              {errors.email && (
                <Alert variant="danger" className="mt-2">
                  {errors.email}
                </Alert>
              )}
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
              />

              {errors.password && (
                <Alert variant="danger" className="mt-2">
                  {errors.password}
                </Alert>
              )}
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>

              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone"
              />

              {errors.phone && (
                <Alert variant="danger" className="mt-2">
                  {errors.phone}
                </Alert>
              )}
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Gender</Form.Label>

          <div>
            <Form.Check
              inline
              type="radio"
              label="Male"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />

            <Form.Check
              inline
              type="radio"
              label="Female"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />

            <Form.Check
              inline
              type="radio"
              label="Other"
              name="gender"
              value="Other"
              checked={formData.gender === "Other"}
              onChange={handleChange}
            />
          </div>

          {errors.gender && (
            <Alert variant="danger" className="mt-2">
              {errors.gender}
            </Alert>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Customer Type</Form.Label>

          <Form.Select
            name="customerType"
            value={formData.customerType}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Customer Type
            </option>
            <option value="Regular">Regular</option>
            <option value="Premium">Premium</option>
            <option value="Corporate">Corporate</option>
          </Form.Select>
        </Form.Group>

        <Row>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>

              <Form.Select
                name="city"
                value={formData.city}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select City
                </option>
                <option value="Surat">Surat</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Vadodara">Vadodara</option>
                <option value="Rajkot">Rajkot</option>
              </Form.Select>

              {errors.city && (
                <Alert variant="danger" className="mt-2">
                  {errors.city}
                </Alert>
              )}
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>State</Form.Label>

              <Form.Select
                name="state"
                value={formData.state}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select State
                </option>
                <option value="Gujarat">Gujarat</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Rajasthan">Rajasthan</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Country</Form.Label>

              <Form.Select
                name="country"
                value={formData.country}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Select Country
                </option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Skills</Form.Label>

          <div>
            <Form.Check
              inline
              type="checkbox"
              label="HTML"
              value="HTML"
              checked={formData.skills.includes("HTML")}
              onChange={handleSkillChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="CSS"
              value="CSS"
              checked={formData.skills.includes("CSS")}
              onChange={handleSkillChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="JavaScript"
              value="JavaScript"
              checked={formData.skills.includes("JavaScript")}
              onChange={handleSkillChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="React"
              value="React"
              checked={formData.skills.includes("React")}
              onChange={handleSkillChange}
            />
          </div>

          {errors.skills && (
            <Alert variant="danger" className="mt-2">
              {errors.skills}
            </Alert>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Interests</Form.Label>

          <div>
            <Form.Check
              inline
              type="checkbox"
              label="Sports"
              value="Sports"
              checked={formData.interests.includes("Sports")}
              onChange={handleInterestChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="Music"
              value="Music"
              checked={formData.interests.includes("Music")}
              onChange={handleInterestChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="Travel"
              value="Travel"
              checked={formData.interests.includes("Travel")}
              onChange={handleInterestChange}
            />

            <Form.Check
              inline
              type="checkbox"
              label="Reading"
              value="Reading"
              checked={formData.interests.includes("Reading")}
              onChange={handleInterestChange}
            />
          </div>
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>

              <Form.Control
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Registration Date</Form.Label>

              <Form.Control
                type="date"
                name="registrationDate"
                value={formData.registrationDate}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Address</Form.Label>

          <Form.Control
            as="textarea"
            rows={3}
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Customer Status</Form.Label>

          <div>
            <Form.Check
              inline
              type="radio"
              label="Active"
              name="status"
              value="Active"
              checked={formData.status === "Active"}
              onChange={handleChange}
            />

            <Form.Check
              inline
              type="radio"
              label="Inactive"
              name="status"
              value="Inactive"
              checked={formData.status === "Inactive"}
              onChange={handleChange}
            />
          </div>
        </Form.Group>

        <Button type="submit" variant="primary">
          {editUser ? "Update User" : "Add User"}
        </Button>

        {editUser && (
          <Button variant="secondary" className="ms-2" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </Form>
    </Card>
  );
}

export default UserForm;