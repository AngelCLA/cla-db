import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
    findFirstSidebarItemLink,
    useDoc,
    useDocsSidebar,
} from '@docusaurus/plugin-content-docs/client';
import type { PropSidebarItem } from '@docusaurus/plugin-content-docs';
import { JsonLd } from './json-ld';

/**
 * Returns the chain of sidebar categories that contain the page.
 * useSidebarBreadcrumbs() cannot be used because it returns null
 * when the visible breadcrumbs are disabled in the config.
 */
function findCategoryPath(items: PropSidebarItem[], permalink: string): PropSidebarItem[] | undefined {
    for (const item of items) {
        if (item.type === 'link' && item.href === permalink) {
            return [];
        }
        if (item.type === 'category') {
            if (item.href === permalink) {
                return [];
            }
            const subPath = findCategoryPath(item.items, permalink);
            if (subPath) {
                return [item, ...subPath];
            }
        }
    }
    return undefined;
}

function isArticle(source: string): boolean {
    return source.includes('/docs/articles/');
}

/**
 * Structured data for every docs page:
 * - BreadcrumbList that mirrors the sidebar hierarchy. The visible breadcrumbs
 *   are disabled, so without this markup crawlers do not see where a page
 *   belongs. Sidebar categories have no page of their own, so they link to
 *   their first item, like a click on the category in the sidebar does.
 * - TechArticle (or Article for pages under docs/articles/) with the title,
 *   description, image and the last git modification date.
 */
export function DocJsonLd() {
    const { metadata, frontMatter } = useDoc();
    const { siteConfig } = useDocusaurusContext();
    const sidebar = useDocsSidebar();
    const categories = sidebar ? findCategoryPath(sidebar.items, metadata.permalink) ?? [] : [];
    const pageUrl = siteConfig.url + metadata.permalink;
    const imagePath = (frontMatter as { image?: string; }).image;
    const imageUrl = useBaseUrl(imagePath ?? '', { absolute: true });

    const crumbs: { name: string; url: string; }[] = [
        // CLA-DB: rebranded breadcrumb root.
        { name: 'CLA DB', url: siteConfig.url + '/' },
    ];
    categories.forEach(category => {
        if (category.type !== 'category') {
            return;
        }
        const href = category.href ?? findFirstSidebarItemLink(category);
        if (href) {
            crumbs.push({ name: category.label, url: siteConfig.url + href });
        }
    });
    crumbs.push({ name: metadata.title, url: pageUrl });
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: crumb.url,
        })),
    };

    const lastUpdatedAt = metadata.lastUpdatedAt;
    // CLA-DB: resolve the fallback social image against baseUrl so /docs/ref/ is included.
    const fallbackSocialImageUrl = useBaseUrl('/img/cla-db-social-card.png', { absolute: true });
    const socialImageUrl = imageUrl || fallbackSocialImageUrl;
    const articleType = isArticle(metadata.source) ? 'Article' : 'TechArticle';
    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': articleType,
        headline: metadata.title,
        description: metadata.description,
        url: pageUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        image: socialImageUrl,
        ...(lastUpdatedAt ? { dateModified: new Date(lastUpdatedAt).toISOString().slice(0, 10) } : {}),
        inLanguage: 'en',
        // Google lists author as a recommended property of Article types.
        // CLA-DB: attribute the fork's documentation to CLA DB, not the upstream domain.
        author: {
            '@type': 'Organization',
            name: 'CLA DB',
            url: 'https://db.claangel.site',
        },
        about: {
            '@type': 'SoftwareApplication',
            name: 'CLA DB',
            url: siteConfig.url + '/',
        },
        // CLA-DB: logo URL must include /docs/ref/.
        publisher: {
            '@type': 'Organization',
            name: 'CLA DB',
            url: siteConfig.url,
            logo: {
                '@type': 'ImageObject',
                url: useBaseUrl('/files/logo/cla-db-mark.svg', { absolute: true }),
            },
        },
    };

    return (
        <>
            <JsonLd data={breadcrumbJsonLd} />
            <JsonLd data={articleJsonLd} />
        </>
    );
}
