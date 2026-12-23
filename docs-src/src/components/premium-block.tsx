import React, { ReactNode } from 'react';
import { IconPremium } from './icons/premium';

export function PremiumBlock(props: {
    /**
     * Optional additional content to display below the default text.
     */
    children?: ReactNode;
}) {
    return (
        <div
            className="rxui-premium-block"
            style={{
                borderLeft: '3px solid var(--color-middle)',
                padding: '10px 16px',
                marginTop: 16,
                marginBottom: 16,
                fontSize: '0.9em',
                opacity: 0.9,
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                    paddingRight: 10
                }}>
                <IconPremium />
                </div>
                <span>
                    {/* CLA-DB: clarify that upstream RxDB Premium plugins are not included in this fork. */}
                    This plugin belongs to upstream RxDB Premium and is not included in CLA DB (<code>@clatech/db</code>).
                </span>
            </div>
            {props.children && <div style={{ marginTop: 6 }}>{props.children}</div>}
        </div>
    );
}
