// CLA-DB: Cloudflare Pages serves foo.html at /foo. Resolve the canonical
// route inside Docusaurus without changing the URL, links, or static output.
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import renderRoutes from '@docusaurus/renderRoutes';
import routes from '@generated/routes';
import { matchRoutes } from 'react-router-config';
import type { RouteConfig, RouteConfigComponentProps } from 'react-router-config';

function pathKey(path: string): string {
    return path.replace(/\/$/, '').toLowerCase();
}

function registerAliases(root: RouteConfig[]): void {
    const canonical = root.slice();
    const registered = new Set<string>();
    const htmlPaths: string[] = [];
    function collect(routeList: RouteConfig[]) {
        for (const route of routeList) {
            if (route.exact && typeof route.path === 'string') {
                registered.add(pathKey(route.path));
                if (route.path.endsWith('.html')) {
                    htmlPaths.push(route.path);
                }
            }
            if (route.routes) {
                collect(route.routes);
            }
        }
    }
    collect(canonical);

    const aliases: RouteConfig[] = [];
    for (const pathname of htmlPaths) {
        const path = pathname.slice(0, -'.html'.length);
        const key = pathKey(path);
        if (registered.has(key)) {
            continue;
        }
        registered.add(key);
        function Alias({ location }: RouteConfigComponentProps) {
            // The sidebar and the page must both see the canonical location.
            return renderRoutes(canonical, {}, { location: { ...location, pathname } });
        }
        Alias.preload = () => Promise.all(matchRoutes(canonical, pathname).map(({ route }) => {
            const component = route.component;
            if (component && 'preload' in component && typeof component.preload === 'function') {
                return component.preload();
            }
        }));
        aliases.push({ path, exact: true, component: Alias });
    }
    // Docusaurus's non-exact docs layout would otherwise match before aliases.
    root.unshift(...aliases);
}

// Docusaurus imports client modules before it renders or preloads its routes.
if (ExecutionEnvironment.canUseDOM) {
    registerAliases(routes);
}
