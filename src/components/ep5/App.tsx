import React from 'react'
import { Button, Dropdown, Form, InputGroup, Table, Badge } from 'react-bootstrap'

const App = () => {
  // Sample data
  const students = [
    {
      id: 1,
      code: "SV001",
      name: "Nguyễn Văn A",
      dob: "21/12/2023",
      email: "nva@gmail.com",
      status: "active",
    },
    {
      id: 2,
      code: "SV002",
      name: "Nguyễn Thị B",
      dob: "21/11/2022",
      email: "ntb@gmail.com",
      status: "inactive",
    },
  ]

  return (
    <div className="w-75 m-auto">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center">
        <h2>Quản lý sinh viên</h2>
        <Button variant="primary">Thêm mới sinh viên</Button>
      </div>

      {/* Filters */}
      <div className="mt-3 d-flex justify-content-end align-items-center gap-2">
        <Dropdown>
          <Dropdown.Toggle variant="success" id="dropdown-basic">
            Sắp xếp theo tuổi
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item href="#">Tăng dần</Dropdown.Item>
            <Dropdown.Item href="#">Giảm dần</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <InputGroup className="w-auto">
          <Form.Control
            placeholder="Tìm kiếm từ khóa theo tên hoặc email"
            aria-label="Search"
            style={{ minWidth: "250px" }}
          />
        </InputGroup>
      </div>

      {/* Table */}
      <Table striped bordered hover responsive className="mt-3 text-center align-middle">
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>  
              <td>{s.code}</td>
              <td>{s.name}</td>
              <td>{s.dob}</td>
              <td>{s.email}</td>
              <td>
                {s.status === "active" ? (
                  <Badge bg="success">Đang hoạt động</Badge>
                ) : (
                  <Badge bg="danger">Ngừng hoạt động</Badge>
                )}
              </td>
              <td>
                <div className="d-flex gap-2 justify-content-center">
                  <Button variant="outline-secondary" size="sm">
                    Chặn
                  </Button>
                  <Button variant="outline-warning" size="sm">
                    Sửa
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    Xóa
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default App
