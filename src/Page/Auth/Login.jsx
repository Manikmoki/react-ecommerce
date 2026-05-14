import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);  // ✅

  const validate = {
    email: (value) => {
      if (!value) return "Email is required";
      if (!/^(?!.*\.\.)[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]{1,63}(\.[A-Za-z]{2,})+$/.test(value)) return "Enter valid email (abc@gmail.com)";
      return null;
    },
    password: (value) => {
      if (!value) return "Password is required";
      if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&#])\S{8,20}$/.test(value))
        return "8-20 chars, uppercase, lowercase, number & special char (@$!%*?&#) required";
      return null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailError = validate.email(email);
    if (emailError) { setError(emailError); return; }

    const passwordError = validate.password(password);
    if (passwordError) { setError(passwordError); return; }

    setError("");

    const users = JSON.parse(
      localStorage.getItem("users") ||
      '[{"email":"test@gmail.com","password":"123456"}]'
    );

    const foundUser = users.find(
      u => u.email === email && u.password === password
    );

    if (foundUser) {
      const token = Math.random().toString(36).substring(2);
      localStorage.setItem("token", token);
      alert("Login Successful!");
      navigate("/");
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className='bg-[url("src/assets/image/bg4.jpeg")] bg-cover bg-no-repeat w-full min-h-screen flex items-center justify-center px-5'>
      <div className="bg-white p-8 rounded shadow-md w-80">
        <h2 className="mb-4 text-xl font-semibold text-center">Login</h2>

        {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded"
          />

          {/* ✅ Eye button */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 rounded w-full pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button type="submit" className="bg-black text-white py-2 rounded hover:opacity-80">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;