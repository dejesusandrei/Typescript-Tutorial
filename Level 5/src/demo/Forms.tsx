import React, { useState } from "react";

type LoginFormProps = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [form, setForm] = useState<LoginFormProps>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e: React.SubmitEvent<HTMLFormElement>) =>{
    e.preventDefault();
    console.log(form);

    setForm({email: "", password: ""});
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
}