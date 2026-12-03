import { motion } from 'framer-motion'

function Anime() {
	const anime = [
		'Neon Genesis Evangelion',
		'Steins;Gate',
		'Serial Experiments Lain',
		'Fate',
		'Death Note',
		'Frieren',
		'Manaria Friends',
		'Darling in the FranXX',
		'Chained Soldier',
		'High School DxD',
		'Fullmetal Alchemist',
		'Mushoku Tensei',
		'Bleach',
		'Code Geass',
		'Sword Art Online',
		'The Eminence in Shadow',
		'Lycoris Recoil',
		'86',
		'Ghost in the Shell',
		'Owari no Seraph',
		'Vanitas no Carte',
		'Akame ga Kill',
		'Hellsing',
		'Call of the Night'
	]

	return (
		<div className="relative mx-3 my-6 border-dashed border-4 p-2">
			<ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0">
				{anime.map((name, i) => (
					<motion.li
						key={name}
						initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
						animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
						whileHover={{ scale: 1.03, y: -3 }}
						transition={{
							duration: 0.35,
							delay: i * 0.04,
							ease: 'easeOut'
						}}
						className="border-dotted border-4 px-4 py-3 duration-200 cursor-pointer"
					>
						{name}
					</motion.li>
				))}
			</ul>
		</div>
	)
}

export default Anime
