import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Dashboard from "./Dashboard";
import * as studentService from "../services/studentService";

jest.mock("../services/studentService");

describe("Dashboard Component", () => {
  const mockStudents = [
    { id: 1, name: "John", email: "john@test.com", age: 20, phone: "123456" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    studentService.getStudents.mockResolvedValue({ data: mockStudents });
  });

  test("renders dashboard title", async () => {
    render(<Dashboard onLogout={jest.fn()} />);

    expect(
      screen.getByText("Student Management System")
    ).toBeInTheDocument();
  });

  test("fetches and displays students", async () => {
    render(<Dashboard onLogout={jest.fn()} />);

    const student = await screen.findByText("John");
    expect(student).toBeInTheDocument();
  });

  test("adds new student", async () => {
    studentService.createStudent.mockResolvedValue({});
    studentService.getStudents.mockResolvedValue({ data: mockStudents });

    render(<Dashboard onLogout={jest.fn()} />);

    fireEvent.change(screen.getByPlaceholderText("Name"), {
      target: { value: "Alice" },
    });

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "alice@test.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Age"), {
      target: { value: "22" },
    });

    fireEvent.change(screen.getByPlaceholderText("Phone"), {
      target: { value: "99999" },
    });

    fireEvent.click(screen.getByText("Add Student"));

    await waitFor(() => {
      expect(studentService.createStudent).toHaveBeenCalledTimes(1);
    });

    // wait for modal success message (ensures state updates finished)
    await screen.findByText("Student added successfully");
  });

  test("opens confirm modal on delete click", async () => {
    render(<Dashboard onLogout={jest.fn()} />);

    // wait for students to render first
    await screen.findByText("John");

    fireEvent.click(screen.getByText("Delete"));

    expect(
      await screen.findByText(
        "Are you sure you want to delete this student?"
      )
    ).toBeInTheDocument();
  });
});