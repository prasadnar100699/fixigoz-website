export default function StructuredData() {
 const data = {
  "@context":"https://schema.org",
  "@type":"LocalBusiness",
  name:"Fixigoz India Pvt. Ltd.",
  url:"https://www.fixigoz.com",
  image:"https://www.fixigoz.com/assets/fixigoz-logo.webp",
  telephone:"+91-9921216238",
  email:"inquiry@fixigoz.com",
  address:{"@type":"PostalAddress","addressLocality":"Pune","addressRegion":"Maharashtra","addressCountry":"IN"},
  areaServed:{"@type":"City","name":"Pune"},
  description:"Printing, stationery, gifting, flower jewellery, event decoration, digital marketing and landscaping services."
 };
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>;
}
