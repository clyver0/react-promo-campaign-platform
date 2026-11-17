import { Button } from "../Button";

export const UiKit = () => (
  <section className="section-home section-home-secondary">
    <div className="bg-black p-2 text-white flex flex-col gap-4 ">
      <span className="font-title">Fonts</span>
      <span>font-paragraph</span>
      <span className="font-title">font-title</span>
    </div>

    <div className="text-white flex flex-col gap-4 rounded-3xl">
      <span className="bg-black p-2 font-title">Colors</span>
      <div className="p-2 bg-primary-100  ">color-primary-100</div>
      <div className="p-2 bg-primary-300 ">color-primary-300</div>
      <div className="p-2 bg-pri-main ">color-primary-500</div>
      <div className="p-2 bg-primary-700 ">color-primary-700</div>
      <div className="p-2 bg-primary-900 ">color-primary-900</div>
      <div className="p-2 bg-secondary-100 ">color-secondary-100</div>
      <div className="p-2 bg-secondary-300 ">color-secondary-300</div>
      <div className="p-2 bg-secondary-500 ">color-secondary-500</div>
      <div className="p-2 bg-sec-main ">color-secondary-700</div>
      <div className="p-2 bg-sec-main ">color-secondary-900</div>
    </div>

    <div className="text-white flex flex-col gap-4 rounded-3xl">
      <span className="bg-black p-2  font-title">Shadows</span>

      <div className="p-2 bg-sec-main  rounded-3xl shadow-xs">
        shadow-xs
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-sm">
        shadow-sm
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-md">
        shadow-md
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-lg">
        shadow-lg
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-xl">
        shadow-xl
      </div>

      <img className="p-2 w-16 drop-shadow-xs" src="/images/base/logo.png" />
      <img className="p-2 w-16 drop-shadow-sm" src="/images/base/logo.png" />
      <img className="p-2 w-16 drop-shadow-md" src="/images/base/logo.png" />
      <img className="p-2 w-16 drop-shadow-lg" src="/images/base/logo.png" />
      <img className="p-2 w-16 drop-shadow-xl" src="/images/base/logo.png" />

      <div className="p-2 bg-sec-main  rounded-3xl shadow-neon-xs">
        shadow-neon-xs
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-neon-sm">
        shadow-neon-sm
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-neon-md">
        shadow-neon-md
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-neon-lg">
        shadow-neon-lg
      </div>
      <div className="p-2 bg-sec-main  rounded-3xl shadow-neon-xl">
        shadow-neon-xl
      </div>

      <img
        className="p-2 w-16 drop-shadow-neon-xs"
        src="/images/base/logo.png"
      />
      <img
        className="p-2 w-16 drop-shadow-neon-sm"
        src="/images/base/logo.png"
      />
      <img
        className="p-2 w-16 drop-shadow-neon-md"
        src="/images/base/logo.png"
      />
      <img
        className="p-2 w-16 drop-shadow-neon-lg"
        src="/images/base/logo.png"
      />
      <img
        className="p-2 w-16 drop-shadow-neon-xl"
        src="/images/base/logo.png"
      />
    </div>

    <div className="text-white flex flex-col gap-4 rounded-3xl">
      <span className="bg-black p-2 font-title">Bgs</span>

      <div className="border-4 border-white w-[80vw] h-screen bg-primary ">
        bg-primary
      </div>
      <div className="border-4 border-white w-[80vw] h-screen bg-secondary ">
        bg-secondary
      </div>
      <div className="border-4 border-white w-[80vw] h-screen bg-accent ">
        bg-accent
      </div>
    </div>

    <div className="text-white flex w-full flex-col gap-4 rounded-3xl">
      <span className="bg-black p-2 font-title">Buttons</span>
      <div className="bg-primary items-center justify-center p-2 flex w-full flex-col gap-4 rounded-3xl">
        <Button color="primary" fill="solid">
          texto
        </Button>
        <Button color="primary" fill="outline">
          texto
        </Button>
        <Button color="primary" fill="transparent">
          texto
        </Button>
      </div>
      <div className=" bg-secondary items-center justify-center p-2 flex w-full flex-col gap-4 rounded-3xl">
        <Button color="secondary" fill="solid">
          texto
        </Button>
        <Button color="secondary" fill="outline">
          texto
        </Button>
        <Button color="secondary" fill="transparent">
          texto
        </Button>
      </div>
    </div>
  </section>
);
