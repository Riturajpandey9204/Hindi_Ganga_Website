import Head from 'next/head'

export default function HeadSEO({ title, description, image }){
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="charset" content="utf-8" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  )
}
