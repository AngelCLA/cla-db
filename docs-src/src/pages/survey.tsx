import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import React from 'react';

export default function Home() {



    return (
        <Layout
            title={'User Survey'}
            description="CLA DB User Survey"
        >
            <Head>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <main>
                <div className='redirectBox' style={{ textAlign: 'center' }}>
                    <a href="/">
                        <div className="logo">
                            <img src="/files/logo/logo_text.svg" alt="RxDB" width={160} />
                        </div>
                    </a>
                    <h1>RxDB User Survey</h1>
                    <p>
                        <b>You will be redirected in a few seconds.</b>
                    </p>
                    <p>
                        <a href="https://forms.gle/pe8vxaXez1A6X95EA">Click here to open the Survey</a>
                    </p>
                    <meta httpEquiv="Refresh" content="0; url=https://forms.gle/pe8vxaXez1A6X95EA" />
                </div>
            </main>
        </Layout >
    );
}
