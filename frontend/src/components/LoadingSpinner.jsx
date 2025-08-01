import { motion } from "framer-motion";

const LoadingSpinner = () => {
	return (
		<div className='min-h-screen bg-gradient-to-br from-[#7F00FF] to-[#E100FF] flex items-center justify-center backdrop-blur-md'>
			<motion.div
				className='w-16 h-16 border-4 border-t-4 border-t-white/70 border-white/20 rounded-full shadow-2xl shadow-pink-500/40'
				animate={{ rotate: 360 }}
				transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
			/>
		</div>
	);
};

export default LoadingSpinner;
