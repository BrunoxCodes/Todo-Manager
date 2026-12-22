import { Link, useNavigate } from "react-router-dom";
import Fields from "../items/fields";
import Input from "../items/input";
import Form from "../items/form";
import Buttons from "../items/buttons";
import { useState } from "react";
// import useAuthApi from "../hooks/useAuthApi";
import api from "../backend/api/axios"

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error,setError] = useState("");
  const [auth,setAuth] = useState<boolean | null>(null);
  const navigator = useNavigate();
  // const { getUser, loading } = useAuthApi();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e: React.SubmitEvent) => {
    e.preventDefault();
    setError("");
    if(!form.email.trim() || !form.password.trim()){
      setAuth(false);
      return;
    }
    
    try{
      const checkData = await api.post("http://localhost:3000/user/login",{
        email: form.email,
        password: form.password
      });

      if(checkData){
      setAuth(true);
      navigator("/dashboard");
    }
    }catch(error: any){
      setAuth(false);
      setError(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Form onSubmit={handleSubmit}>
        <h3 className="text-[1.5em] my-5 font-bold text-center">Sign in To Continue</h3>
        <Fields label="E-mail">
          <Input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange} 
            placeholder="You@example.com...."
          />
        </Fields>
        <Fields label="password">
          <Input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange} 
            placeholder="Type your password...."
          />
        </Fields>
        <Buttons className="w-full rounded-lg p-1 bg-[#00d44e] cursor-pointer mb-10">Log in</Buttons>
        <span className="text-center text-[1.1em]">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#00d44e]">
            Register
          </Link>
        </span>
        <p className={`text-center ${auth ? 'text-green-400' : 'text-red-400'}`}>{auth===false ? "Failed" : ""}</p>
      </Form>
    </div>
  );
}
