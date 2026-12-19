/** The Dasenter logo: dark lettering on light pages, white lettering in dark mode. */
export function Logo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/dasenter-logo-dark.png" alt="Dasenter" width={130} height={36} className="block h-9 w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/dasenter-logo-light.png" alt="Dasenter" width={130} height={36} className="hidden h-9 w-auto dark:block" />
    </>
  );
}
