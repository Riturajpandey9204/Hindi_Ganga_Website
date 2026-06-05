import siteConfig from '../config/siteConfig'

export default function WhatsAppButton(){
  const href = `https://wa.me/${siteConfig.whatsapp.replace(/[+\s]/g,'')}`
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed right-4 bottom-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition text-lg z-30">
      💬
    </a>
  )
}
