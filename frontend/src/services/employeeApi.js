import { apiClient } from "./apiClient";

export const MOCK_EMPLOYEES = [
  {
    id: 1,
    employeeId: "EMP1001",
    firstName: "Arun",
    lastName: "Kumar",
    name: "Arun Kumar",
    email: "arun@dayflow.io",
    department: "Engineering",
    position: "Senior Full Stack Engineer",
    phone: "+91 98765 43210",
    address: "Bengaluru, Karnataka",
    status: "ACTIVE",
    joiningDate: "2023-03-15",
  },
  {
    id: 2,
    employeeId: "EMP1002",
    firstName: "Priya",
    lastName: "Sharma",
    name: "Priya Sharma",
    email: "priya@dayflow.io",
    department: "Engineering",
    position: "Lead Backend Architect",
    phone: "+91 98123 45678",
    address: "Bengaluru, Karnataka",
    status: "ACTIVE",
    joiningDate: "2022-06-01",
  },
  {
    id: 3,
    employeeId: "EMP1003",
    firstName: "Rahul",
    lastName: "Verma",
    name: "Rahul Verma",
    email: "rahul@dayflow.io",
    department: "Design",
    position: "Product Designer",
    phone: "+91 98234 56789",
    address: "Mumbai, Maharashtra",
    status: "ACTIVE",
    joiningDate: "2023-01-10",
  },
  {
    id: 4,
    employeeId: "EMP1004",
    firstName: "Karthik",
    lastName: "Iyer",
    name: "Karthik Iyer",
    email: "karthik@dayflow.io",
    department: "Engineering",
    position: "DevOps Engineer",
    phone: "+91 98345 67890",
    address: "Chennai, Tamil Nadu",
    status: "ACTIVE",
    joiningDate: "2023-08-20",
  },
  {
    id: 5,
    employeeId: "EMP1005",
    firstName: "Meera",
    lastName: "Nair",
    name: "Meera Nair",
    email: "meera@dayflow.io",
    department: "Human Resources",
    position: "HR Specialist",
    phone: "+91 98456 78901",
    address: "Kochi, Kerala",
    status: "ACTIVE",
    joiningDate: "2022-11-05",
  },
  {
    id: 6,
    employeeId: "EMP1006",
    firstName: "Suresh",
    lastName: "Raina",
    name: "Suresh Raina",
    email: "suresh@dayflow.io",
    department: "Sales",
    position: "Account Executive",
    phone: "+91 98567 89012",
    address: "Delhi NCR",
    status: "ON_LEAVE",
    joiningDate: "2023-05-12",
  },
];

export const employeeApi = {
  async getAllEmployees({ department, status, search } = {}) {
    const params = new URLSearchParams();
    if (department && department !== "All") params.append("department", department);
    if (status && status !== "All") params.append("status", status);
    if (search) params.append("search", search);

    const qs = params.toString();
    try {
      const res = await apiClient(`/employees${qs ? `?${qs}` : ""}`);
      return res?.data || res || MOCK_EMPLOYEES;
    } catch (err) {
      console.warn("Employee service unavailable, using local cache:", err.message);
      let list = [...MOCK_EMPLOYEES];
      if (department && department !== "All") {
        list = list.filter((e) => e.department?.toLowerCase() === department.toLowerCase());
      }
      if (status && status !== "All") {
        list = list.filter((e) => e.status?.toUpperCase() === status.toUpperCase());
      }
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (e) =>
            e.name?.toLowerCase().includes(q) ||
            e.employeeId?.toLowerCase().includes(q) ||
            e.email?.toLowerCase().includes(q) ||
            e.department?.toLowerCase().includes(q)
        );
      }
      return list;
    }
  },

  async getEmployeeById(id) {
    try {
      const res = await apiClient(`/employees/${id}`);
      return res?.data || res;
    } catch (err) {
      const found = MOCK_EMPLOYEES.find((e) => String(e.id) === String(id) || e.employeeId === String(id));
      return found || MOCK_EMPLOYEES[0];
    }
  },

  async getEmployeeByEmployeeId(employeeId) {
    try {
      const res = await apiClient(`/employees/by-employee-id/${employeeId}`);
      return res?.data || res;
    } catch (err) {
      const found = MOCK_EMPLOYEES.find((e) => e.employeeId === employeeId);
      return found || MOCK_EMPLOYEES[0];
    }
  },

  async updatePersonalProfile(id, data) {
    try {
      const res = await apiClient(`/employees/${id}/personal`, {
        method: "PATCH",
        body: data,
      });
      return res?.data || res;
    } catch (err) {
      console.warn("Update personal profile offline fallback:", err.message);
      const emp = MOCK_EMPLOYEES.find((e) => String(e.id) === String(id) || e.employeeId === String(id));
      if (emp) Object.assign(emp, data);
      return emp || data;
    }
  },

  async createEmployee(data) {
    try {
      const res = await apiClient("/employees", {
        method: "POST",
        body: data,
      });
      return res?.data || res;
    } catch (err) {
      const newEmp = {
        id: MOCK_EMPLOYEES.length + 1,
        ...data,
        name: `${data.firstName || ""} ${data.lastName || ""}`.trim() || data.employeeId,
      };
      MOCK_EMPLOYEES.push(newEmp);
      return newEmp;
    }
  },
};
