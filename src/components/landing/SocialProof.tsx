
export const SocialProof = () => {
  return (
    <section className="bg-background py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-lg font-semibold leading-8 text-foreground">
            Trusted by the most competitive FPL communities
          </h2>
          <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
            {/* Placeholder logos */}
            <p className="col-span-2 max-w-full object-contain lg:col-span-1 text-foreground-muted text-center text-2xl font-bold">Logo 1</p>
            <p className="col-span-2 max-w-full object-contain lg:col-span-1 text-foreground-muted text-center text-2xl font-bold">Logo 2</p>
            <p className="col-span-2 max-w-full object-contain lg:col-span-1 text-foreground-muted text-center text-2xl font-bold">Logo 3</p>
            <p className="col-span-2 max-w-full object-contain sm:col-start-2 lg:col-span-1 text-foreground-muted text-center text-2xl font-bold">Logo 4</p>
            <p className="col-span-2 col-start-2 max-w-full object-contain sm:col-start-auto lg:col-span-1 text-foreground-muted text-center text-2xl font-bold">Logo 5</p>
          </div>
        </div>
      </div>
    </section>
  );
};
