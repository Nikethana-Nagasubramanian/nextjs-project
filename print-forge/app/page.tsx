import {Stack} from 'phosphor-react';

export default function Home() {
  return(
    <main className="flex flex-wrap w-auto gap-6 px-2 py-4 items-center justify-center
    mx-auto md:flex-row max-w-7xl">
      <div className="flex flex-col w-[600px] gap-12">
        <div className="text">
          <h6 className="uppercase font-normal text-base">Your go-to platform for 3D printing files</h6>
          <h1 className="font-semibold text-4xl">Discover what’s possible with 3D printing</h1>
          <p className="w-auto text-xl">
            Join our community of creators and explore a vast library of user-submitted models.
          </p>
        </div>
        <button className="uppercase border-2 border-black w-fit px-6 py-3 text-black
        transition duration-100 bg-white border-black hover:bg-black hover:text-white"
        >
          Browse Models
        </button>
      </div>
      <div className="right-content">
        <img src="/hero-image.png"/>
      </div>
    </main>
  )
}
