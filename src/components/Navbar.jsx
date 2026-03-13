export default function Navbar(){

return(

<nav className="fixed top-0 w-full backdrop-blur-md bg-white/5 z-50">

<div className="max-w-6xl mx-auto flex justify-between p-4">

<h1 className="text-xl font-bold">Portfolio</h1>

<ul className="flex gap-6">
<li><a href="#home">Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#work">Work</a></li>
<li><a href="#contact">Contact</a></li>
</ul>

</div>
</nav>

)
}