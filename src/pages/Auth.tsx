import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Auth() {
  const location = useLocation();
  const [mode, setMode] = useState<"login" | "signup">(() => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get("mode") === "login" ? "login" : "signup";
  });
  const [error, setError] = useState<string | undefined>(undefined);
  const { signUp, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const nextMode = searchParams.get("mode") === "login" ? "login" : "signup";
    setMode((currentMode) =>
      currentMode === nextMode ? currentMode : nextMode,
    );
  }, [location.search]);

  function switchMode(nextMode: "login" | "signup") {
    setMode(nextMode);
    const nextSearch = nextMode === "login" ? "?mode=login" : "?mode=signup";

    if (location.search !== nextSearch) {
      navigate(`/auth${nextSearch}`);
    }
  }

  function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    setError(undefined);

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    let result;
    if (mode === "signup") {
      result = signUp(email.trim(), password);
    } else {
      result = login(email.trim(), password);
    }

    if (result.success) {
      navigate("/");
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="flex-1 py-8">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          {mode === "signup" ? "Sign Up" : "Login"}
        </h1>
        <form onSubmit={onSubmit}>
          {error && (
            <div className="bg-red-100 text-red-700 border border-red-300 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          <div className="mb-6">
            <label
              className="block mb-2 font-medium text-gray-800"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-3 border border-gray-300 rounded text-base focus:outline-none focus:border-blue-500 transition-colors"
              id="email"
              name="email"
              required
            />
          </div>
          <div className="mb-6">
            <label
              className="block mb-2 font-medium text-gray-800"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-3 border border-gray-300 rounded text-base focus:outline-none focus:border-blue-500 transition-colors"
              id="password"
              name="password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full px-8 py-4 rounded bg-blue-500 text-white font-medium text-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
        <div className="mt-6 text-center text-gray-500">
          {mode === "signup" ? (
            <p>
              Already have an account?{" "}
              <span
                className="text-blue-500 font-medium cursor-pointer hover:underline"
                onClick={() => switchMode("login")}
              >
                Login
              </span>
            </p>
          ) : (
            <p>
              Don't have an account?{" "}
              <span
                className="text-blue-500 font-medium cursor-pointer hover:underline"
                onClick={() => switchMode("signup")}
              >
                Signup
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Auth;
