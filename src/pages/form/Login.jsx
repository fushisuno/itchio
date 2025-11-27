"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { loginUser, setAuth } from "../../services/authService";

const loginSchema = z.object({
  identifier: z.string().min(1, "Informe seu username ou email"),
  password: z.string().min(1, "Informe sua senha"),
});

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    const result = loginUser(data.identifier, data.password);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    setAuth();
    toast.success("Login realizado!");

    setTimeout(() => {
      window.location.href = "/gamejams"; // ou /home
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <Toaster />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col bg-base-100 p-8 rounded-lg shadow-xl w-full max-w-md gap-2"
      >
        <h2 className="text-3xl font-bold text-center mb-2">
          Log in to your itch.io account
        </h2>

        {/* Username or Email */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Username or email</span>
          </label>

          <input
            type="text"
            {...register("identifier")}
            className="input input-bordered w-full h-12"
            placeholder="Required"
          />

          <p className="text-error text-sm h-4">
            {errors.identifier?.message}
          </p>
        </div>

        {/* Password */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className="input input-bordered w-full h-12 pr-12"
              placeholder="Required"
            />

            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>

          <p className="text-error text-sm h-4">
            {errors.password?.message}
          </p>
        </div>

        {/* Button */}
        <button type="submit" className="btn btn-primary w-full h-12 mt-2">
          Log in
        </button>

        <div className="text-center mt-2 text-sm">
          or{" "}
          <a className="link link-primary" href="/signup">
            Create account
          </a>{" "}
          ·{" "}
          <a className="link link-primary" href="#">
            Forgot password
          </a>
        </div>

        <div className="divider">Or log in with another site</div>

        <button className="btn btn-outline w-full flex gap-2">
          <svg width="22" height="22" viewBox="0 0 256 250">
            <path
              fill="currentColor"
              d="M128.00106,0 ..."
            />
          </svg>
          Log in with GitHub
        </button>
      </form>
    </div>
  );
}
