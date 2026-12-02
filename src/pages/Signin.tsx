function Signin() {
  return (
    <section className="flex-1 flex flex-col justify-center items-center">
      <h1 className="text-5xl text-heading">Sign In</h1>
      <form className="mt-4 max-w-[500px] w-full flex flex-col gap-2">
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
          autoComplete="current-password"
        />
        <button
          type="submit"
          className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer"
        >
          Sign In
        </button>
      </form>
    </section>
  );
}

export default Signin;
