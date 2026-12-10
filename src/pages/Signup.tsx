import type { RegisterData } from "../api/auth";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useRegister } from "../hooks/useRegister";
import { useNavigate } from "react-router";
import { ApiError } from "../api/client";
type FormValues = RegisterData & {
  repeatPassword: string;
  agreeTerms: boolean;
};
function Signup() {
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<FormValues>({});
  const mutation = useRegister();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const { username, email, password } = data;
    mutation.mutate(
      { username, email, password },
      {
        onSuccess: () => navigate("/articles"),
        onError: (error) => {
          const message = error instanceof ApiError ? error.errors?.body?.[0] : undefined;
          console.log(message);
          if (message?.includes("users.username")) {
            setError("username", { type: "server", message: "Username is already taken" });
          } else if (message?.includes("users.email")) {
            setError("email", { type: "server", message: "Email is already taken" });
          } else {
            setError("root", { message: error.message });
          }
        },
      },
    );
  };
  return (
    <section className="flex-1 flex flex-col justify-center items-center">
      <h1 className="text-5xl text-heading">Sign Up</h1>
      <form
        className="mt-4 max-w-[500px] w-full flex flex-col gap-2 "
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <input
          type="text"
          placeholder="Username"
          className="input"
          autoComplete="username"
          {...register("username", {
            required: "Username is required",
            minLength: { value: 3, message: "Username must be at least 3 characters" },
            maxLength: { value: 20, message: "Username must be at most 20 characters" },
          })}
        />
        {errors.username && (
          <p className="text-red-500 text-sm mt-1 pl-1">{errors.username.message}</p>
        )}
        <input
          type="email"
          placeholder="Email address"
          className="input"
          autoComplete="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter valid email" },
          })}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1 pl-1">{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          className="input"
          autoComplete="new-password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" },
            maxLength: { value: 40, message: "Password must be at most 40 characters" },
          })}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1 pl-1">{errors.password.message}</p>
        )}
        <input
          type="password"
          placeholder="Repeat Password"
          className="input"
          autoComplete="new-password"
          {...register("repeatPassword", {
            required: "You must repeat your password",
            validate: (value) =>
              value === getValues("password") ? true : "Passwords do not match",
          })}
        />
        {errors.repeatPassword && (
          <p className="text-red-500 text-sm mt-1 pl-1">{errors.repeatPassword.message}</p>
        )}
        <label className="flex items-center gap-2 text-base text-heading ">
          <input
            type="checkbox"
            {...register("agreeTerms", {
              required: "You must check the box",
            })}
          />
          I agree to the processing of my personal information
        </label>
        {errors.agreeTerms && (
          <p className="text-red-500 text-sm mt-1 pl-1">{errors.agreeTerms.message}</p>
        )}

        {errors.root && <p className="text-red-500 text-sm mt-1 pl-1">{errors.root.message}</p>}
        <button
          type="submit"
          className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </section>
  );
}
export default Signup;
