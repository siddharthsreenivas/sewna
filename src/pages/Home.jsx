import Logo from "@/components/Logo";
import { useNavigate } from "react-router-dom";

const Home = () => {

	const navigate = useNavigate();

	return (
		<div className="h-screen w-full flex flex-col overflow-hidden">
			{/* logo */}
			<Logo />

			<div className="flex flex-col md:flex-row w-full h-screen">
				{/* left */}
				<div
					onClick={() => navigate("/portfolio")}
					className="relative cursor-pointer flex-1 h-full w-full group overflow-hidden"
				>
					<div className="absolute inset-0 bg-[url('https://www.joinsewna.com/static/media/designer.80f7a2565c25f4bb9918.jpeg')] object-cover bg-top group-hover:scale-105 transition-all duration-200" />
					<div className="absolute bg-black inset-0 opacity-50" />
					<h1 className="text-white text-xl md:text-2xl xl:text-3xl  whitespace-nowrap font-bold transition-all absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-roboto">
						I am a designer
					</h1>
				</div>
				{/* right */}
				<div
					onClick={() => navigate("/portfolio")}
					className="relative cursor-pointer flex-1 bg-white p-5 md:p-10 h-screen w-full flex"
				>
					<div className="w-[76%] sm:w-[48%] h-11/12 m-auto overflow-hidden shadow-[0px_4px_16px_rgba(17,17,26,0.1),0px_8px_24px_rgba(17,17,26,0.1),0px_16px_56px_rgba(17,17,26,0.1)] shadow-primary/5">
						<video
							autoPlay
							muted
							loop
							className="w-full h-full object-cover"
							src="./heroVid.mp4"
						/>
					</div>
					<h1 className="text-black text-xl md:text-2xl xl:text-3xl whitespace-nowrap w-[80%] sm:w-[52%]  text-center font-bold transition-all absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-roboto bg-white px-8 py-1 border border-neutral-400">
						I need a designer
					</h1>
				</div>
			</div>
		</div>
	);
};
export default Home;
