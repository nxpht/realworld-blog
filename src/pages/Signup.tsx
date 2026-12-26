import { type RegisterData } from "../api/auth";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useRegister } from "../hooks/useRegister";
import { ApiError } from "../api/client";
import FieldError from "../components/FieldError";
import { emailRules, passwordRules, usernameRules } from "../lib/validation";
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
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const { username, email, password } = data;
    mutation.mutate(
      { username, email, password },
      {
        onError: (error) => {
          const serverMessage = error instanceof ApiError ? error.errors?.body?.[0] : undefined;
          if (serverMessage?.includes("users.username")) {
            setError("username", { type: "server", message: "Username is already taken" });
          } else if (serverMessage?.includes("users.email")) {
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
          {...register("username", usernameRules)}
        />
        <FieldError message={errors.username?.message} />
        <input
          type="email"
          placeholder="Email address"
          className="input"
          autoComplete="email"
          {...register("email", emailRules)}
        />
        <FieldError message={errors.email?.message} />

        <input
          type="password"
          placeholder="Password"
          className="input"
          autoComplete="new-password"
          {...register("password", { required: "Password is required", ...passwordRules })}
        />
        <FieldError message={errors.password?.message} />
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
        <FieldError message={errors.repeatPassword?.message} />
        <label className="flex items-center gap-2 text-base text-heading ">
          <input
            type="checkbox"
            {...register("agreeTerms", {
              required: "You must check the box",
            })}
          />
          I agree to the processing of my personal information
        </label>
        <FieldError message={errors.agreeTerms?.message} />

        <FieldError message={errors.root?.message} />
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
