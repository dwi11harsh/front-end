export const Hero = () => {
  return (
    <div className="my-40 flex flex-col items-center justify-center">
      <h1 className="max-w-3xl bg-gradient-to-b from-neutral-50 to-neutral-500 bg-clip-text text-center text-7xl leading-tight font-extrabold tracking-tight text-transparent">
        Unleash the power of
        <br />
        intuitive finance
      </h1>
      <p className="mx-auto mt-10 max-w-3xl text-center text-xl text-neutral-400 selection:bg-white">
        Say goodbye to the outdated financial tools. Every small business owner,
        <br />
        regardless of the background, can now manage their business like a pro.
        <br />
        Simple. Intuitive. And never boring.
      </p>

      <div className="mt-8 flex w-full max-w-lg justify-center">
        <input
          type="text"
          placeholder="enter your name"
          className="focus:ring-primary mr-4 flex-1 rounded-xl border border-neutral-600 text-white transition duration-200 placeholder:text-neutral-500 focus:ring-2 focus:outline-none"
        />
        <button className="relative cursor-pointer rounded-2xl px-4 py-2 text-white ring ring-neutral-700">
          <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-cyan-400/0 via-cyan-400/90 to-cyan-400/0 transition-opacity duration-500 group-hover:opacity-40"></span>
          Join Waitlist
        </button>
      </div>
    </div>
  );
};
