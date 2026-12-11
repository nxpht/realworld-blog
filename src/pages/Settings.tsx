import type { User } from "../api/types";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useLogout } from "../hooks/useLogout";
import { useUpdateUser } from "../hooks/useUpdateUser";
import { useNavigate } from "react-router";
import { ApiError } from "../api/client";
type SettingsFormValues = {
  username: string;
  email: string;
  bio: string;
  image: string;
  password?: string;
};
function Settings() {
  const { user, loading } = useCurrentUser();

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return <SettingsForm user={user} />;
}
type SettingsFormProps = {
  user: User;
};
function SettingsForm({ user }: SettingsFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    defaultValues: {
      username: user.username,
      email: user.email,
      bio: user?.bio ?? "",
      image: user?.image ?? "",
      password: "",
    },
  });
  const mutation = useUpdateUser();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<SettingsFormValues> = (data) => {
    const { password, ...rest } = data;
    const updates = password === "" ? rest : data;
    mutation.mutate(updates, {
      onSuccess: () => navigate("/articles"),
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
    });
  };
  const handleLogout = useLogout();
  return (
    <section className="flex flex-col items-center px-4 pt-10 pb-16">
      <h1 className="text-5xl text-heading">Your Settings</h1>
      <div className="mt-6 w-full max-w-[500px] flex flex-col">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <input
              type="text"
              placeholder="Username"
              className="input w-full"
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
          </div>

          <div>
            <input
              type="email"
              placeholder="Email address"
              className="input w-full"
              autoComplete="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 pl-1">{errors.email.message}</p>
            )}
          </div>

          <textarea
            rows={4}
            placeholder="Input your bio"
            className="input resize-none"
            {...register("bio")}
          />

          <div>
            <input
              type="url"
              placeholder="Avatar image (URL)"
              className="input w-full"
              {...register("image", {
                pattern: { value: /^https?:\/\/\S+$/, message: "Please enter valid URL" },
              })}
            />
            {errors.image && (
              <p className="text-red-500 text-sm mt-1 pl-1">{errors.image.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="New password"
              className="input w-full"
              autoComplete="new-password"
              {...register("password", {
                minLength: { value: 6, message: "Password must be at least 6 characters" },
                maxLength: { value: 40, message: "Password must be at most 40 characters" },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1 pl-1">{errors.password.message}</p>
            )}
          </div>
          {errors.root && <p className="text-red-500 text-sm mt-1 pl-1">{errors.root.message}</p>}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? "Updating..." : "Update Settings"}
          </button>
        </form>
        <button
          type="button"
          onClick={handleLogout}

          className="self-start mt-6 border border-danger text-danger rounded-lg px-4 py-2 text-sm cursor-pointer hover:bg-danger hover:text-white transition-colors"
        >
          Or click here to logout
        </button>
      </div>
    </section>
  );
}
export default Settings;
