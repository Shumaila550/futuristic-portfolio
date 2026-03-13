export default function Contact(){

return(

<section id="contact" className="py-20">

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

<div>

<h2 className="text-4xl font-bold mb-6">
Contact
</h2>

<p>Phone: +92 123456789</p>
<p>Email: example@mail.com</p>
<p>Address: Pakistan</p>

</div>

<div className="bg-white/5 p-6 rounded-xl">

<input className="w-full p-3 mb-4 bg-black/40 rounded"
placeholder="Name"/>

<input className="w-full p-3 mb-4 bg-black/40 rounded"
placeholder="Email"/>

<textarea className="w-full p-3 mb-4 bg-black/40 rounded"
placeholder="Message"/>

<button className="px-6 py-3 bg-purple-600 rounded-lg">
Send Message
</button>

</div>

</div>
</section>

)
}