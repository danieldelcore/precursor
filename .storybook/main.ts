import { relative, resolve, sep } from 'node:path';
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig, type Plugin } from 'vite';
import { buildPackage } from '../scripts/build.mjs';
import { buildTokens } from '../scripts/build-tokens.mjs';

function watchPackages(): Plugin {
    return {
        name: 'precursor-workspaces',
        configureServer(server) {
            let pending = Promise.resolve();
            server.watcher.on('change', (file) => {
                const path = relative(process.cwd(), file).split(sep).join('/');
                const match =
                    /^(packages\/[^/]+\/[^/]+|fixtures)\/[^/]+\.tsx?$/.exec(
                        path,
                    );
                const isTokenSource =
                    /^packages\/theming\/tokens\/themes\/(?:[^/]+\/)+[^/]+\.json$/.test(
                        path,
                    );
                if ((!match && !isTokenSource) || path.endsWith('.spec.tsx'))
                    return;

                pending = pending
                    .then(() =>
                        isTokenSource ? buildTokens() : buildPackage(match![1]),
                    )
                    .then(() => server.ws.send({ type: 'full-reload' }))
                    .catch((error) =>
                        server.config.logger.error(String(error)),
                    );
            });
        },
    };
}

export default {
    framework: '@storybook/react-vite',
    stories: ['../examples/**/*.stories.tsx'],
    staticDirs: ['../assets'],
    typescript: { reactDocgen: false },
    core: { disableTelemetry: true },
    async viteFinal(config, { configType }) {
        await buildPackage('fixtures');

        return mergeConfig(config, {
            resolve: {
                alias: [
                    {
                        find: /^\.\.\/fixtures$/,
                        replacement: resolve('fixtures/dist/browser.mjs'),
                    },
                ],
            },
            plugins: configType === 'DEVELOPMENT' ? [watchPackages()] : [],
        });
    },
} satisfies StorybookConfig;
