import { useState } from "react";
import Login from './Login';
import Register from "./Register";

function Auth() {  // ✅ No props!
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className='bg-[url("src/assets/image/bg.jpeg")] bg-cover bg-no-repeat max-w-8xl mx-auto p-20'>
      <div className="flex flex-col items-center">
        {isLogin ? (
          <>
            <Login />  {/* ✅ No props! */}
            <p className="text-white">
              Don't have an account?{" "}
              <button className="text-yellow-500" onClick={() => setIsLogin(false)}>
                Register
              </button>
            </p>
          </>
        ) : (
          <>
            <Register onSuccess={() => setIsLogin(true)} />
            <p className="text-white">
              Already have an account?{" "}
              <button className="text-yellow-500" onClick={() => setIsLogin(true)}>
                Login
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Auth;