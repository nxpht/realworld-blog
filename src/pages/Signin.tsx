import { useForm, type SubmitHandler } from "react-hook-form";
import { type LoginData } from "../api/auth";
import { useNavigate } from "react-router";
import { useLogin } from "../hooks/useLogin";
function Signin() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginData>({});
  const mutation = useLogin();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<LoginData> = (data) => {
    mutation.mutate(data, {
      onSuccess: () => navigate("/articles"),
      onError: (error) => {
        setError("root", { message: error.message });
      },
    });
  };
  return (
    <section className="flex-1 flex flex-col justify-center items-center">
      <h1 className="text-5xl text-heading">Sign In</h1>
      <form
        className="mt-4 max-w-[500px] w-full flex flex-col gap-2"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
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
          autoComplete="current-password"
          {...register("password", {
            required: "Password is required",
          })}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1 pl-1">{errors.password.message}</p>
        )}

        {errors.root && <p className="text-red-500 text-sm mt-1 pl-1">{errors.root.message}</p>}
        <button
          type="submit"
          className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </section>
  );
}

export default Signin;
