import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar"; // Import Navbar

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Password validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);

    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}

      {/* Register Page - Full Screen Background */}
      <div className="relative flex items-center justify-center flex-1 p-4 overflow-y-auto">
        {/* Background Image - Fixed */}
        <div
          className="fixed inset-0 w-full h-full bg-center bg-no-repeat bg-cover -z-10"
          style={{
            backgroundImage: "url('/register.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Overlay for better readability */}
          <div className="absolute inset-0 w-full h-full bg-black bg-opacity-40"></div>
        </div>

        {/* Registration Card - Centered and Responsive */}
        <div className="relative z-10 w-full max-w-md my-8">
          <div className="overflow-hidden bg-white border-0 shadow-2xl rounded-2xl">
            {/* Header with Gradient */}
            <div className="px-4 py-6 bg-gradient-to-r from-orange-500 to-amber-600 sm:px-8 sm:py-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3 bg-white rounded-full sm:w-16 sm:h-16 sm:mb-4">
                  <svg
                    className="w-7 h-7 sm:w-10 sm:h-10 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
               
                <p className="text-xs text-orange-100 sm:text-sm md:text-base">
                  Create your account to get started
                </p>
              </div>
            </div>

            {/* Form Content */}
            <div className="px-4 py-6 sm:px-6 md:px-8 sm:py-8">
              {error && (
                <div className="px-3 py-2 mb-4 text-xs text-red-700 border-l-4 border-red-500 rounded sm:px-4 sm:py-3 sm:mb-6 sm:text-sm bg-red-50">
                  <p className="font-medium">Error</p>
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-sm transition border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent sm:text-base"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-sm transition border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent sm:text-base"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-sm transition border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent sm:text-base"
                    placeholder="Create a password"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-gray-700">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-sm transition border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent sm:text-base"
                    placeholder="Confirm your password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-semibold py-2.5 sm:py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="w-4 h-4 mr-2 -ml-1 text-white sm:w-5 sm:h-5 sm:mr-3 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating Account...
                    </span>
                  ) : (
                    "Register"
                  )}
                </button>
              </form>

              <div className="mt-4 text-center sm:mt-6">
                <p className="text-xs text-gray-600 sm:text-sm">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-amber-600 hover:text-amber-700 hover:underline"
                  >
                    Login here
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 text-xs text-center text-white sm:mt-6 drop-shadow sm:text-sm">
            <p>
              By registering, you agree to our Terms of Service and Privacy
              Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
