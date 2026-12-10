import { glob, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import ts from 'typescript';

export function slug(name) {
    return name
        .replace(/([a-z\d])([A-Z])/g, '$1-$2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .toLowerCase();
}

function jsDoc(symbol, checker) {
    return ts.displayPartsToString(symbol.getDocumentationComment(checker));
}

function defaultValues(symbol) {
    const declaration = symbol.valueDeclaration;
    const fn =
        declaration && ts.isVariableDeclaration(declaration)
            ? declaration.initializer
            : declaration;
    const parameter =
        fn && ts.isFunctionLike(fn) ? fn.parameters[0] : undefined;
    if (!parameter || !ts.isObjectBindingPattern(parameter.name))
        return new Map();
    return new Map(
        parameter.name.elements.flatMap((element) => {
            if (!element.initializer || !ts.isIdentifier(element.name))
                return [];
            return [
                [
                    element.propertyName?.getText() ?? element.name.text,
                    element.initializer.getText(),
                ],
            ];
        }),
    );
}

function propsFor(symbol, checker, signature) {
    const param = signature.parameters[0];
    if (!param) return [];
    const where = symbol.valueDeclaration ?? symbol.declarations?.[0];
    const props = checker.getTypeOfSymbolAtLocation(param, where);
    const defaults = defaultValues(symbol);
    return checker.getPropertiesOfType(props).map((prop) => ({
        name: prop.getName(),
        type: checker
            .typeToString(
                checker.getNonOptionalType(
                    checker.getTypeOfSymbolAtLocation(prop, where),
                ),
                where,
                ts.TypeFormatFlags.NoTruncation |
                    ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
            )
            .replace(/ \| undefined$/u, ''),
        required: !(prop.flags & ts.SymbolFlags.Optional),
        description: jsDoc(prop, checker),
        defaultValue: defaults.get(prop.getName()),
    }));
}

export async function buildCatalog() {
    const path = resolve('tsconfig.json');
    const { config, error } = ts.readConfigFile(path, ts.sys.readFile);
    if (error)
        throw new Error(
            ts.flattenDiagnosticMessageText(error.messageText, '\n'),
        );
    const { options } = ts.parseJsonConfigFileContent(
        config,
        ts.sys,
        dirname(path),
    );
    const packages = await Promise.all(
        (
            await Array.fromAsync(
                glob(
                    'packages/{components,elements,forms,layout,theming}/*/package.json',
                ),
            )
        ).map(async (manifest) => ({
            ...JSON.parse(await readFile(manifest, 'utf8')),
            category: manifest.split('/')[1],
            entry: resolve(dirname(manifest), 'index.ts'),
        })),
    );
    const program = ts.createProgram(
        packages.map(({ entry }) => entry),
        options,
    );
    const checker = program.getTypeChecker();

    const entries = packages
        .flatMap((pkg) => {
            const source = program.getSourceFile(pkg.entry);
            const module = source && checker.getSymbolAtLocation(source);
            if (!module)
                throw new Error('Missing public entry for ' + pkg.name);

            const exports = checker.getExportsOfModule(module);
            return exports.flatMap((exported) => {
                const publicName = exported.getName();
                const target =
                    exported.flags & ts.SymbolFlags.Alias
                        ? checker.getAliasedSymbol(exported)
                        : exported;
                const name =
                    publicName === 'default'
                        ? (target.valueDeclaration?.name?.getText() ??
                          target.getName())
                        : publicName;
                if (
                    publicName === 'default' &&
                    exports.some(
                        (named) =>
                            named.getName() === name &&
                            (named.flags & ts.SymbolFlags.Alias
                                ? checker.getAliasedSymbol(named)
                                : named) === target,
                    )
                )
                    return [];
                if (
                    !/^[A-Z][a-zA-Z0-9]*$/u.test(name) ||
                    !(target.flags & ts.SymbolFlags.Value)
                )
                    return [];
                const signature = checker
                    .getTypeOfSymbolAtLocation(
                        target,
                        target.valueDeclaration ?? source,
                    )
                    .getCallSignatures()[0];
                if (!signature) return [];
                return [
                    {
                        name,
                        slug: slug(name),
                        packageName: pkg.name,
                        changelogPath: resolve(
                            dirname(pkg.entry),
                            'CHANGELOG.md',
                        ),
                        version: pkg.version,
                        family: pkg.name.split('/')[1],
                        category: pkg.category,
                        description: jsDoc(target, checker) || pkg.description,
                        isDefault: publicName === 'default',
                        props: propsFor(target, checker, signature),
                    },
                ];
            });
        })
        .sort((first, second) => first.name.localeCompare(second.name, 'en'));
    const ids = new Set();
    for (const entry of entries) {
        if (ids.has(entry.slug))
            throw new Error('Duplicate component slug ' + entry.slug);
        ids.add(entry.slug);
    }
    return entries;
}
