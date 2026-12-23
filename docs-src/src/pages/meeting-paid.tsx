import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import React, { useEffect } from 'react';
import { triggerTrackingEvent } from '../components/trigger-event';
const FILE_EVENT_ID = 'paid-meeting-link-clicked';

export default function Meeting() {
    useEffect(() => {
        (() => {
            triggerTrackingEvent(FILE_EVENT_ID, 100, 1);
        })();
    });

    return (
        <Layout
            title={'Meeting'}
            description="CLA DB Meeting Scheduler"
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
                    <h1>RxDB Meeting Scheduler</h1>
                    <p>
                        <b>You will be redirected in a few seconds.</b>
                    </p>
                    <p>
                        <a href="https://rxdb.pipedrive.com/scheduler/Z6A0M1sr/rxdb-1h-paid-consulting-session">Click here</a>
                    </p>
                    <meta httpEquiv="Refresh" content="0; url=https://rxdb.pipedrive.com/scheduler/Z6A0M1sr/rxdb-1h-paid-consulting-session" />
                </div>
            </main>
        </Layout >
    );
}

