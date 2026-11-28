import Image from "next/image";

export default function ProfileImage() {
  return (
    <div className="profile-image relative h-[650px] w-full">
      <div className="portrait-glow" aria-hidden="true" />
      <Image
        src="/images/profile.png"
        alt="Bipradip Nandy"
        fill
        priority
        className="object-contain object-bottom"
        sizes="(max-width: 760px) 100vw, 50vw"
      />
      <span className="orbit orbit-code" aria-hidden="true">&lt;/&gt;</span>
      <span className="orbit orbit-react" aria-hidden="true">⚛</span>
      <span className="orbit orbit-python" aria-hidden="true">Py</span>
      <span className="orbit orbit-next" aria-hidden="true">N</span>
    </div>
  );
}
