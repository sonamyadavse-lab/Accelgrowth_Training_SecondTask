import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { RegisterSchema } from "../schemas/authSchema";
import { FaFacebookF, FaGoogle  } from "react-icons/fa";

import { Link } from "react-router-dom";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(RegisterSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (<>
  <div className="bg-blue-500 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-5xl rounded-2xl border border-white p-2">
        
        <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-lg">

          
          <div className="hidden md:flex md:w-7/12 flex-col bg-[white]">
            <img
              src="image.png"
              alt="login"
              className="w-full h-[500px] object-cover"
            />

          </div>
                  {/* ----------------------------------------//--------------------------------- */}
        
          <div className="w-full md:w-5/12 bg-gray-100 p-6">
            <span> Welcome to
            <h2 className="font-bold text-xl text-blue-700">
            Design School

            </h2>
            </span>

            <button className=" w-full flex items-center justify-center gap-2 mx-auto border border-white px-4 py-2 rounded-md text-sm text-gray-600 bg-white mb-4 mt-4 ">
              <FaGoogle />
              Continue with Google
            </button>

 <button className=" w-full flex items-center justify-center gap-2 mx-auto border border-white px-4 py-2 rounded-md text-sm text-gray-600 bg-white mb-4 mt-4 ">
              <FaFacebookF /> 
              Login with Facebook
            </button>
            <p className="text-center text-xs text-gray-500 mb-4">
             ------------------------------------ OR-------------------------------------
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="bg-white p-4 rounded-xl shadow-sm">

                <input type="text" placeholder="Name" className="w-full mb-3 px-3 py-2 border border-white bg-gray-200 rounded  focus:outline-none"{...register("name")}/>
                {errors?.name && (<p className="text-red-500 text-sm"> {errors.name.message}</p>)}

                <input type="text" placeholder="Email" className="w-full mb-3 px-3 py-2 border border-white bg-gray-200 rounded  focus:outline-none"{...register("email")}/>
                {errors?.email && (<p className="text-red-500 text-sm"> {errors.email.message}</p>)}

                <input type="password"placeholder="Password"className="w-full mb-3 px-3 py-2  border border-white bg-gray-200 rounded focus:outline-none"{...register("password")}/> {errors?.password && (<p className="text-red-500 text-sm">{errors.password.message}</p>)}

                <div className="flex justify-between items-center text-sm mb-3">
                  <label className="flex items-center gap-1">
                    <input type="checkbox" />I accept all terms and conditions
                  </label></div>

                <input type="submit" value="Register" className="w-full bg-blue-700 text-white py-2 rounded-md cursor-pointer"/>
              </div>
            </form>

            <p className="text-center text-sm mt-4">
              Alredy Register Yet?{" "}
              <Link to="/" className="font-semibold text-[blue]">Login</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  </>
  );
};

export default Register;