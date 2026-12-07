import Image from 'next/image';

export default function Scissor() {
  return (
    <div className="group flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-linear-to-b from-[hsl(39,89%,49%)] to-[hsl(28,76%,44%)] p-[14px] transition-transform duration-300 ease-out hover:scale-105 hover:shadow-[0_0_35px_hsl(39,89%,49%,0.55)] md:h-40 md:w-40">
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
        <Image
          src="/images/icon-scissors.svg"
          alt="Scissors"
          width={51}
          height={58}
          className="h-12 w-auto transition-transform duration-300 group-hover:scale-110 md:h-16"
        />
      </div>
    </div>
  );
}
