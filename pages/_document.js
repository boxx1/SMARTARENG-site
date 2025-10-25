
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="et">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <title>Smart Areng - AI koolitused ja automatiseerimine tehisintellektiga</title>
        <meta name="description" content="MTÜ Smart Areng — AI koolitused ja äriprotsesside automatiseerimine. Demosüsteem 1 aastaks tasuta." />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
