import React, { useState, memo } from "react";
import { z } from "zod";

type LoginFormProps = {
  email: string;
  password: string;
};

const LoginFormSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type Login = z.infer<typeof LoginFormSchema>;

const LoginForm = memo(() => {
  const [form, setForm] = useState<LoginFormProps>({
    email: "",
    password: "",
  });

  const [count, setCount] = useState(0);
  console.log("Form Rendered");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e: React.SubmitEvent<HTMLFormElement>) =>{
    e.preventDefault();
    const result = LoginFormSchema.safeParse(form);

    if (!result.success) {
      console.log(result.error.message);
      return;
    }

    console.log("Valid form:", result.data);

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

      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>
    </form>
  );
});

export default LoginForm;