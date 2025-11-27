"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { createUser } from "../../services/authService";

// Schema Zod
const registerSchema = z
  .object({
    username: z.string().min(3, "Username deve ter ao menos 3 caracteres"),
    password: z.string().min(6, "Senha deve ter ao menos 6 caracteres"),
    password_repeat: z.string().min(6, "Repita a senha corretamente"),
    email: z.string().email("Email inválido"),
    gamer_account: z.boolean().optional(),
    developer_account: z.boolean().optional(),
    digest_signup: z.boolean().optional(),
    accept_terms: z
      .boolean()
      .refine((val) => val === true, "Você deve aceitar os termos"),
  })
  .refine((data) => data.password === data.password_repeat, {
    message: "Senhas não coincidem",
    path: ["password_repeat"],
  });

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [slug, setSlug] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "all",
  });

  const username = watch("username");
  const password = watch("password");
  const password_repeat = watch("password_repeat");
  const email = watch("email");

  const updateSlug = (value) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    setSlug(sanitized);
  };

  const getInputClass = (field, value) => {
    if (errors[field])
      return "input input-bordered input-error w-full h-12";
    if (value && !errors[field])
      return "input input-bordered input-success w-full h-12";
    return "input input-bordered w-full h-12";
  };

  // **Função real de submissão**
  const onSubmit = (data) => {
    // Salva o usuário no localStorage
    createUser({
      username: data.username,
      email: data.email,
      password: data.password,
    });

    toast.success("Conta criada com sucesso!");

    // Redireciona para login após 1s
    setTimeout(() => {
      window.location.href = "/login";
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <Toaster />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col bg-base-100 rounded-lg shadow-xl p-8 w-full max-w-md gap-1"
      >
        <h2 className="text-3xl font-bold mb-4 text-center">Criar conta</h2>

        {/* Username */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Username</span>
          </label>

          <input
            type="text"
            {...register("username", {
              onChange: (e) => updateSlug(e.target.value),
            })}
            className={getInputClass("username", username)}
            autoFocus
          />

          <p className="h-4 text-error text-sm mt-1">
            {errors.username?.message}
          </p>
        </div>

        {/* Slug Preview */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Your profile page will be</span>
          </label>

          <input
            type="text"
            className="input input-bordered bg-base-200 w-full h-12"
            value={`http://${slug || "username"}.itch.io/`}
            disabled
          />
        </div>

        {/* Password */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Password</span>
          </label>

          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className={`${getInputClass("password", password)} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>

          <p className="h-4 text-error text-sm mt-1">
            {errors.password?.message}
          </p>
        </div>

        {/* Repeat Password */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Repeat password</span>
          </label>

          <input
            type={showPassword ? "text" : "password"}
            {...register("password_repeat")}
            className={getInputClass("password_repeat", password_repeat)}
          />

          <p className="h-4 text-error text-sm mt-1">
            {errors.password_repeat?.message}
          </p>
        </div>

        {/* Email */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Email</span>
          </label>

          <input
            type="email"
            {...register("email")}
            className={getInputClass("email", email)}
          />

          <p className="h-4 text-error text-sm mt-1">
            {errors.email?.message}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2 pt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("gamer_account")}
              className="checkbox"
              defaultChecked
            />
            <span className="label-text">
              I'm interested in playing or downloading games
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("developer_account")}
              className="checkbox"
            />
            <span className="label-text">
              I'm interested in distributing content
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("digest_signup")}
              className="checkbox"
            />
            <span className="label-text">
              Sign me up for the bi-monthly digest
            </span>
          </label>
        </div>

        {/* Accept Terms */}
        <div className="form-control">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("accept_terms")}
              className="checkbox checkbox-primary"
            />
            <span className="label-text">
              I accept the{" "}
              <a href="#" className="link link-primary">
                Terms of Service
              </a>
            </span>
          </label>

          <p className="h-4 text-error text-sm mt-1">
            {errors.accept_terms?.message}
          </p>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-full h-12 text-lg">
          Create account
        </button>

        <p className="text-center mt-2 text-sm">
          Already have an account?{" "}
          <a href="/login" className="link link-primary">
            Log in
          </a>
        </p>
      </form>
    </div>
  );
}
