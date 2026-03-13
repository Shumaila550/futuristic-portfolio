import { motion } from "framer-motion"

export default function Hero(){

return(

<section id="home" className="min-h-screen flex items-center glow">

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 p-10">

<div>

<motion.h1
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
className="text-5xl font-bold"
>
Hi, I'm Shahzad
</motion.h1>

<h2 className="text-2xl text-purple-400 mt-3">
Front-End Developer
</h2>

<p className="mt-5 text-gray-300">
I build responsive and modern web applications with clean design and smooth user experiences.
</p>

<button className="mt-6 px-6 py-3 bg-purple-600 rounded-lg">
Contact
</button>

</div>

<div>
<img
className="rounded-xl"
src="https://i.pravatar.cc/400"
/>
</div>

</div>
</section>

)

}