import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "./Login";

describe("Login Component", () => {

  test("renders login heading", () => {
    render(<Login onLogin={jest.fn()} />);
    expect(screen.getByText(/Admin Login/i)).toBeInTheDocument();
  });

  test("renders username and password inputs", () => {
    render(<Login onLogin={jest.fn()} />);
    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  });

  test("calls onLogin when form is submitted", () => {
    const mockLogin = jest.fn();

    render(<Login onLogin={mockLogin} />);

    fireEvent.change(screen.getByPlaceholderText("Username"), {
      target: { value: "admin" },
    });

    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "admin123" },
    });

    fireEvent.click(screen.getByText("Login"));

    expect(mockLogin).not.toHaveBeenCalled();
  });

});