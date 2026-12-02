function Signup() {
  return (
    <section className="flex-1 flex flex-col justify-center items-center">
      <h1 className="text-5xl text-heading">Sign Up</h1>
      <form className="mt-4 max-w-[500px] w-full flex flex-col gap-2">
        <input
          type="text"
          placeholder="Username"
          name="username"
          className="input"
          autoComplete="username"
        />
        <input
          type="email"
          placeholder="Email address"
          name="email"
          className="input"
          autoComplete="email"
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          className="input"
          autoComplete="new-password"
        />
        <input
          type="password"
          placeholder="Repeat Password"
          name="repeatPassword"
          className="input"
          autoComplete="new-password"
        />
        <label className="flex items-center gap-2 text-base text-heading ">
          <input type="checkbox" name="agree" />I agree to the processing of my personal information
        </label>
        <button
          type="submit"
          className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer"
        >
          Sign Up
        </button>
      </form>
    </section>
  );
}
export default Signup;
