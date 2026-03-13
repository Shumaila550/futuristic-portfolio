import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

export default function Projects(){

return(

<section id="work" className="py-20">

<div className="max-w-6xl mx-auto">

<h2 className="text-4xl text-center font-bold mb-10">
Recent Work
</h2>

<div className="grid md:grid-cols-2 gap-10">

<div className="bg-white/5 p-6 rounded-xl">

<img src="https://picsum.photos/500/300" className="rounded-lg"/>

<h3 className="text-xl mt-4">Example Project</h3>

<p className="text-gray-400">
A modern web app built using React and Tailwind.
</p>

<div className="flex gap-4 mt-3">
<FaGithub/>
<FaExternalLinkAlt/>
</div>

</div>

<div className="bg-white/5 p-6 rounded-xl">

<img src="https://picsum.photos/501/300" className="rounded-lg"/>

<h3 className="text-xl mt-4">Example Project</h3>

<p className="text-gray-400">
Responsive dashboard UI with animations.
</p>

<div className="flex gap-4 mt-3">
<FaGithub/>
<FaExternalLinkAlt/>
</div>

</div>

</div>

</div>
</section>

)
}