import { useState } from "react";

function Register({ onSuccess }) {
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
      if (value.length < 8) return "Minimum 8 characters required";
      if (value.length > 20) return "Maximum 20 characters allowed";
      if (!/(?=.*[A-Z])/.test(value)) return "At least one uppercase letter required";
      if (!/(?=.*[a-z])/.test(value)) return "At least one lowercase letter required";
      if (!/(?=.*[0-9])/.test(value)) return "At least one number required";
      if (!/(?=.*[@$!%*?&#])/.test(value)) return "At least one special character required (@$!%*?&)";
      if (/\s/.test(value)) return "Spaces are not allowed";
      return null;
    }
  };


  const handleRegister = (e) => {
    e.preventDefault();

    const emailError = validate.email(email);
    if (emailError) { setError(emailError); return; }

    const passwordError = validate.password(password);
    if (passwordError) { setError(passwordError); return; }

    setError("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    console.log(users);

    const exists = users.find(u => u.email === email);
    if (exists) { setError("User already exists!"); return; }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup Successful! Now Login.");
    onSuccess();
  };

  return (
    <div className='bg-[url("src/assets/image/bg4.jpeg")] bg-cover bg-no-repeat min-h-screen flex items-center justify-center px-5'>
      <div className="bg-white p-8 rounded shadow-md w-80">
        <h2 className="text-xl font-semibold mb-4 text-center">Register</h2>

        {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;