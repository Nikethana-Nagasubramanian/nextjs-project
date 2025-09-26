'use client';
import { Stack, Globe, Flag } from 'phosphor-react';

export default function AboutPage() {
  return (
    <main
      className="flex flex-wrap w-auto gap-6 px-2 py-12 items-left justify-center
    mx-auto md:flex-row max-w-7xl"
    >
      <div className="hero-content flex flex-row gap-12 items-center">
        <img src="/hero-image-square.png" className="w-[630px] h-[630px]" />
        <div className="hero-text w-[600px] flex flex-col gap-4">
          <h6 className="uppercase font-normal text-base">About PrintForge</h6>
          <h1 className="font-semibold text-6xl">
            Empowering makers worldwide
          </h1>
          <p className="w-auto text-3xl">
            Founded in 2023, PrintForge has quickly become the go-to platform
            for 3D printing enthusiasts, makers, and professional designers to
            share and discover amazing STL files for 3D printing. Our mission is
            to foster a vibrant community where creativity meets technology,
            enabling anyone to bring their ideas to life through 3D printing.
          </p>
        </div>
      </div>

      
      <div className="benefits-section flex flex-row gap-16">
        <div className="card-one w-[350px] gap-4 p-5">
          <h2 className="flex items-center gap-3">
            <Stack size={32} />
            <span>100K+ Models</span>
          </h2>
          <p className='w-auto'>
            Access our vast library of community-created 3D models, from practical tools to artistic creations.
          </p>
        </div>
        <div className="card-two w-[350px] gap-4 p-5">
          <h2 className="flex items-center gap-3">
            <Globe size={32} />
            <span>Active Community</span>
          </h2>
          <p className='w-auto'>
            Most models are free to download, with optional premium features for power users.
          </p>
        </div>
        <div className="card-three w-[350px] gap-4 p-5">
          <h2 className="flex items-center gap-3">
            <Flag size={32} />
            <span>Free To Use</span>
          </h2>
          <p className='w-auto'>
            Most models are free to download, with optional premium features for power users.
          </p>
        </div>
      </div>
    </main>
  );
}
