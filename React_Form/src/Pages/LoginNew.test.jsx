import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LoginNew } from "./LoginNew";

describe("LoginNew Component", () => {
  const renderComponent = () => {
    const queryClient = new QueryClient();

    return render(
      <QueryClientProvider client={queryClient}>
        <LoginNew />
      </QueryClientProvider>
    );
  };

  test("renders login form", () => {
    renderComponent();

    expect(
      screen.getByRole("heading", {
        name: "Login",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Type email here")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Login",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "New User",
      })
    ).toBeInTheDocument();
  });

  test("user can type email and password", async () => {
    const user = userEvent.setup();

    renderComponent();

    const emailInput =
      screen.getByPlaceholderText(
        "Type email here"
      );

    const passwordInput =
      screen.getByPlaceholderText(
        "Password"
      );

    await user.type(
      emailInput,
      "test@gmail.com"
    );

    await user.type(
      passwordInput,
      "123456"
    );

    expect(emailInput).toHaveValue(
      "test@gmail.com"
    );

    expect(passwordInput).toHaveValue(
      "123456"
    );
  });

  test("login button is enabled initially", () => {
    renderComponent();

    const loginButton =
      screen.getByRole("button", {
        name: "Login",
      });

    expect(loginButton).toBeEnabled();
  });
});