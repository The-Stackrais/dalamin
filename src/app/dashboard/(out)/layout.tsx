import Image from 'next/image';

export default function SignedOutLayout({ children }: LayoutProps<'/dashboard'>) {
  return (
    <main className="page-top grid min-h-svh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <Image src="/brand/logo.svg" alt="Dalamin" width={180} height={36} loading="eager" className="mx-auto h-9 w-auto" />
        <div className="mt-8 rounded-[2rem] bg-white p-6 shadow-[0_2rem_5rem_-2.5rem_rgb(23_13_56/0.5)] ring-1 ring-ink/8 sm:p-9">{children}</div>
      </div>
    </main>
  );
}
