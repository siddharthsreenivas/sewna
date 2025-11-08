import { Link } from "react-router-dom";

const Logo = () => {
	return (
		<div className="fixed top-0 z-50 px-4 lg:px-12 text-theme font-bold">
			<Link to='/'>
				<span className="font-pacifico text-[2.5rem]">se</span>
				<span className="font-popins text-[2.1rem] -tracking-[0.1rem]">
					w<span className="italic text-[1.7rem]">N</span>
				</span>
				<span className="font-popins text-[2.2rem] -tracking-[0.1rem]">a.</span>
			</Link>
		</div>
	);
};
export default Logo;
