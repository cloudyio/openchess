import Image from "next/image";
import Form from 'next/form'


export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center font-sans pointer-events-auto h-screen">
      <main className="flex flex-1 max-w-3xl items-center justify-centre py-32  sm:items-start">
        <div className="flex-col items-center">
          <h1 className="text-3xl font-bold text-center"> Open Chess </h1>
        
          <div className="flex gap-12 mt-8 items-center justify-center  w-48 ">
            <button className="italic font-semibold  border-gray-300 mouse-pointer">
              [ Import PGN ]
            </button>
            <div className="flex items-center self-stretch mt-8">
              <div className="w-px bg-gray-200 h-full" />
            </div>


            <Form action="search" className="flex flex-col gap-4 mt-8">
              <label className="font-semibold">Search with chess.com</label>
              <input name="chesscom" placeholder="magnuscarlsen" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"></input>
            </Form>
          </div>
        </div>
      </main>
    </div>
  );
}
