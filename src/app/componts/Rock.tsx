import Image from 'next/image';

export default function Rock() {
  return (
    <div className="group flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-linear-to-b from-[hsl(349,71%,52%)] to-[hsl(347,75%,35%)] p-[14px] transition-transform duration-300 ease-out hover:scale-105 hover:shadow-[0_0_35px_hsl(349,71%,52%,0.55)] md:h-40 md:w-40">
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
        <Image
          src="/images/icon-rock.svg"
          alt="Rock"
          width={48}
          height={48}
          className="h-12 w-auto transition-transform duration-300 group-hover:scale-110 md:h-16"
        />
      </div>
    </div>
  );
}
