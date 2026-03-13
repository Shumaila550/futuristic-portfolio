import { FaReact, FaJs, FaGitAlt } from "react-icons/fa"
import { SiTailwindcss, SiHtml5, SiCss3 } from "react-icons/si"

export default function About(){

return(

<section id="about" className="py-20">

<div className="max-w-5xl mx-auto text-center">

<h2 className="text-4xl font-bold mb-6">About</h2>

<p className="text-gray-400">
I'm a passionate developer focused on building fast and modern websites using React and modern frontend technologies.
</p>

<div className="flex justify-center gap-8 mt-10 text-4xl text-purple-400">

<SiHtml5/>
<SiCss3/>
<FaJs/>
<FaReact/>
<FaGitAlt/>
<SiTailwindcss/>

</div>

</div>
</section>

)
}