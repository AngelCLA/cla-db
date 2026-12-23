import BrowserIcon from '@site/static/files/icons/browser.svg';
import MobileIcon from '@site/static/files/icons/mobile.svg';
import DesktopIcon from '@site/static/files/icons/desktop.svg';
import ServerIcon from '@site/static/files/icons/server.svg';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { replicationLinks } from './replication-links';
import { useState } from 'react';
import { iconAlt } from './icon-alt';

// CLA-DB: helper to prefix internal paths with baseUrl for /docs/ref/.
function useInternalUrl(href: string): string {
    const resolved = useBaseUrl(href);
    return href.startsWith('/') ? resolved : href;
}


export function NavbarDropdownSyncList() {
    return <div className="dropdown-content-sync-integrations">
        {replicationLinks.map((item) => (
            // CLA-DB: SyncTag resolves internal hrefs against baseUrl.
            <SyncTag img={item.iconUrl} href={item.url} key={item.label}>{item.label}</SyncTag>
        ))}
        <div className='clear'></div>
    </div>;
}

export function NavbarDropdown(props: { which: 'sync' | 'storages'; }) {
    // CLA-DB: resolve internal docs paths against baseUrl.
    const replicationUrl = useBaseUrl('/replication.html');
    const localStorageUrl = useInternalUrl('/rx-storage-localstorage.html');
    const dexieUrl = useInternalUrl('/rx-storage-dexie.html');
    const memoryUrl = useInternalUrl('/rx-storage-memory.html');
    const sqliteUrl = useInternalUrl('/rx-storage-sqlite.html');
    const mongoDbUrl = useInternalUrl('/rx-storage-mongodb.html');
    const denoKvUrl = useInternalUrl('/rx-storage-denokv.html');
    const foundationDbUrl = useInternalUrl('/rx-storage-foundationdb.html');
    switch (props.which) {
        case 'sync':
            return <div className="dropdown-content dropdown-content-sync" >
                <a
                    className="dropdown-content-sync-title"
                    href={replicationUrl}
                >
                    <div className="dropdown-content-sync-card">
                        <span
                            className="dropdown-content-sync-title underline-link"
                        >
                            RxDB's realtime Sync Engine for Local-First Apps
                        </span>

                        <p className="dropdown-content-sync-subtitle">
                            The RxDB Sync Engine provides the ability to sync the database state in
                            realtime between the clients and the server. The backend server does not
                            have to be ...
                        </p>
                    </div>
                </a>
                <NavbarDropdownSyncList />
            </div>;
        case 'storages':
            return <div className="dropdown-content dropdown-content-storages">
                {
                    [
                        {
                            title: 'Browser',
                            sub: 'All browsers',
                            icon: <BrowserIcon style={{ height: 26 }} />,
                            links: [
                                // CLA-DB: hide upstream Premium-only storages (IndexedDB, OPFS).
                                {
                                    href: localStorageUrl,
                                    text: 'LocalStorage'
                                },
                                {
                                    href: dexieUrl,
                                    text: 'Dexie.js'
                                },
                                {
                                    href: memoryUrl,
                                    text: 'Memory'
                                },
                            ]
                        },
                        {
                            title: 'Mobile',
                            sub: 'React Native, Capacitor',
                            icon: <MobileIcon style={{ height: 26 }} />,
                            links: [
                                // CLA-DB: hide upstream Premium-only storages (Expo Filesystem, IndexedDB, OPFS).
                                {
                                    href: sqliteUrl,
                                    text: 'SQLite'
                                },
                                {
                                    href: memoryUrl,
                                    text: 'Memory'
                                },
                            ]
                        },
                        {
                            title: 'Desktop',
                            sub: 'Electron, Tauri',
                            icon: <DesktopIcon style={{ height: 26 }} />,
                            links: [
                                // CLA-DB: hide upstream Premium-only storage (Node Filesystem).
                                {
                                    href: sqliteUrl,
                                    text: 'SQLite'
                                },
                                {
                                    href: memoryUrl,
                                    text: 'Memory'
                                }
                            ]
                        },
                        {
                            title: 'Server',
                            sub: 'Node.js, Bun, Deno',
                            icon: <ServerIcon style={{ height: 26 }} />,
                            links: [
                                // CLA-DB: hide upstream Premium-only storage (Node Filesystem).
                                {
                                    href: sqliteUrl,
                                    text: 'SQLite'
                                },
                                {
                                    href: mongoDbUrl,
                                    text: 'MongoDB'
                                },
                                {
                                    href: denoKvUrl,
                                    text: 'DenoKV'
                                }, {
                                    href: foundationDbUrl,
                                    text: 'FoundationDB'
                                },
                                {
                                    href: memoryUrl,
                                    text: 'Memory'
                                },
                            ]
                        },
                    ].map(({ icon, title, sub, links }) => {
                        return <div key={title}>
                            <div className="dropdown-grid-top">
                                <div style={{
                                    height: 53,
                                    float: 'left',
                                    display: 'grid',
                                    placeItems: 'center',
                                    paddingRight: 10,
                                    paddingLeft: 1
                                }}>
                                    {icon}
                                </div>
                                <div style={{
                                    float: 'right'
                                }}>
                                    <span className='dropdown-grid-top-title'>{title}</span><br />
                                    <span className='dropdown-grid-top-sub'>{sub}</span>
                                </div>
                                <div className='clear'></div>
                            </div>
                            <ul className="dropdown-grid-top-links">
                                {links.map(({ href, text }) => {
                                    return <li key={text}>
                                        <a
                                            href={href}
                                            className='navbar__link'
                                        >{text}</a>
                                    </li>;
                                })}
                            </ul>
                        </div>;
                    })
                }
            </div >;
        default:
            throw new Error('no which ' + props.which);
    }
}


export function SyncTag(props: {
    img?: string;
    border?: boolean;
    children?: React.ReactNode;
    href: string;
}) {
    const hasImg = !!props.img;
    const [hovered, setHovered] = useState(false);
    const href = useInternalUrl(props.href);

    return (
        <a
            href={href}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'bottom',
                height: props.border ? 37 : 41,
                paddingTop: 0,
                paddingBottom: 0,
                textAlign: 'center',
                color: 'white',
                fontWeight: hasImg ? 800 : 500,
                whiteSpace: 'nowrap',
                userSelect: 'none',
                transition: 'all 0.2s ease-in-out',
                lineHeight: '100%',
                textDecoration: 'none'
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <img
                draggable={false}
                src={props.img}
                loading="lazy"
                alt={iconAlt(props.img)}
                aria-hidden
                className={'margin-right-6-8'}
                style={{
                    height: '60%',
                    width: 24,
                    marginRight: 6,
                    display: 'block',
                    objectFit: 'contain',
                    filter: !hovered ? 'grayscale(100%) brightness(1.8)' : undefined,
                    transition: 'filter 0.1s ease-in-out',
                }}
            />

            <div style={{
                display: 'flex',
                marginLeft: 1,
                fontSize: 16,
                fontWeight: 700,
                textDecoration: 'none !important'
            }}>{props.children}</div>
        </a>
    );
}
