import HeadSEO from '../components/SEO'
import siteConfig from '../config/siteConfig'

export default function Contact(){
  return (
    <div className="container mx-auto px-4 py-8">
      <HeadSEO title="Contact" description="Contact details and demo booking" />
      <h1 className="text-3xl font-bold">Contact</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded shadow p-6">
          <h3 className="font-semibold text-lg">Get in touch</h3>
          <p className="mt-3 text-gray-700"><strong>Email:</strong> {siteConfig.email}</p>
          <p className="mt-2 text-gray-700"><strong>Phone:</strong> {siteConfig.phone}</p>
          <p className="mt-2 text-gray-700"><strong>WhatsApp:</strong> {siteConfig.whatsapp}</p>
          <p className="mt-2 text-gray-700"><strong>Location:</strong> {siteConfig.location}</p>
        </div>
        <div className="bg-white rounded shadow p-6">
          <h3 className="font-semibold text-lg">Send us a message</h3>
          <form className="mt-4 space-y-3" onSubmit={(e)=>{e.preventDefault(); alert('Demo booked (placeholder)')}}>
            <input className="w-full p-2 border rounded" placeholder="Your Name" required />
            <input className="w-full p-2 border rounded" placeholder="Email" type="email" required />
            <textarea className="w-full p-2 border rounded" placeholder="Message" rows="4"></textarea>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-brandBlue text-white rounded hover:opacity-90">Send Message</button>
              <a className="px-4 py-2 bg-green-500 text-white rounded text-center" href={`https://wa.me/${siteConfig.whatsapp.replace(/[+\s]/g,'')}`} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
