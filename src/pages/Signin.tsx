import { useForm, type SubmitHandler } from "react-hook-form";
import { type LoginData } from "../api/auth";
import { useLogin } from "../hooks/useLogin";
import FieldError from "../components/FieldError";
function Signin() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginData>({});
  const mutation = useLogin();
  const onSubmit: SubmitHandler<LoginData> = (data) => {
    mutation.mutate(data, {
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
        <FieldError message={errors.email?.message} />

        <input
          type="password"
          placeholder="Password"
          className="input"
          autoComplete="current-password"
          {...register("password", {
            required: "Password is required",
          })}
        />
        <FieldError message={errors.password?.message} />

        <FieldError message={errors.root?.message} />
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
