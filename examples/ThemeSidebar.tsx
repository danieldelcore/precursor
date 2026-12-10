import { useId, type CSSProperties } from 'react';
import Button from '@precursor/button';
import Grid from '@precursor/grid';
import Heading from '@precursor/heading';
import Label from '@precursor/label';
import Select from '@precursor/select';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import {
    defaultTheme,
    themeVariants,
    useTheme,
    type ThemeSelection,
} from '@precursor/theme';
import { themePresets, type PresetSelection } from './theme-presets.mjs';
import './theme-sidebar.css';

function isSamePreset(first: PresetSelection, second: PresetSelection) {
    return (
        first.color.light === second.color.light &&
        first.color.dark === second.color.dark &&
        first.spacing === second.spacing &&
        first.shape === second.shape &&
        first.typography === second.typography
    );
}

function ThemeSelect<Value extends string>({
    name,
    label,
    options,
    value,
    onChange,
}: {
    name: string;
    label: string;
    options: readonly Value[];
    value: Value;
    onChange: (value: Value) => void;
}) {
    const id = useId();
    return (
        <Stack gap="xxs">
            <Label htmlFor={id}>{label}</Label>
            <Select
                id={id}
                name={name}
                size="s"
                value={value}
                onChange={(event) => {
                    const selected = options.find(
                        (option) => option === event.currentTarget.value,
                    );
                    if (selected !== undefined && selected !== value)
                        onChange(selected);
                }}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </Select>
        </Stack>
    );
}

export default function ThemeSidebar({
    requested,
    onChange,
    retry,
}: {
    requested: ThemeSelection;
    onChange: (selection: ThemeSelection) => void;
    retry: (() => void) | null;
}) {
    const active = useTheme();
    const presetsLabel = useId();
    const selected = themePresets.find(({ selection }) =>
        isSamePreset(selection, requested),
    );
    const activePreset = themePresets.find(({ selection }) =>
        isSamePreset(selection, active),
    );
    const activeName =
        activePreset?.name ??
        (isSamePreset(active, defaultTheme) ? 'Precursor' : 'Custom');
    const isPending =
        !isSamePreset(active, requested) ||
        active.colorMode !== requested.colorMode;

    function applyPreset(selection: PresetSelection) {
        onChange({ ...selection, colorMode: requested.colorMode });
    }

    return (
        <aside className="palette-theme-sidebar" aria-label="Theme">
            <Stack gap="m">
                <Heading as="h2" size="h3">
                    Theme
                </Heading>
                <section aria-labelledby={presetsLabel}>
                    <div className="palette-presets-heading">
                        <h3 id={presetsLabel}>Presets</h3>
                        <button
                            type="button"
                            className="palette-presets-reset"
                            disabled={isSamePreset(defaultTheme, requested)}
                            onClick={() => applyPreset(defaultTheme)}
                        >
                            Reset preset
                        </button>
                    </div>
                    <div className="palette-presets">
                        {themePresets.map((preset) => (
                            <button
                                key={preset.name}
                                type="button"
                                className="palette-preset"
                                aria-pressed={preset === selected}
                                onClick={() => applyPreset(preset.selection)}
                            >
                                <span
                                    className="palette-preset-preview"
                                    data-typography={
                                        preset.selection.typography
                                    }
                                    data-shape={preset.selection.shape}
                                    aria-hidden="true"
                                >
                                    {preset.swatches.map(
                                        ([surface, accent], slot) => (
                                            <span
                                                key={
                                                    slot === 0
                                                        ? 'light'
                                                        : 'dark'
                                                }
                                                className="palette-preset-swatch"
                                                style={
                                                    {
                                                        '--swatch-surface':
                                                            surface,
                                                        '--swatch-accent':
                                                            accent,
                                                    } as CSSProperties
                                                }
                                            >
                                                <span>Aa</span>
                                                <span className="palette-preset-swatch-detail" />
                                            </span>
                                        ),
                                    )}
                                </span>
                                <span className="palette-preset-name">
                                    {preset.name}
                                </span>
                                <span className="palette-preset-description">
                                    {preset.description}
                                </span>
                            </button>
                        ))}
                    </div>
                </section>
                <Grid columns={2} gap="xs">
                    <ThemeSelect
                        name="colorMode"
                        label="Color mode"
                        options={['auto', 'light', 'dark']}
                        value={requested.colorMode}
                        onChange={(colorMode) =>
                            onChange({ ...requested, colorMode })
                        }
                    />
                    <ThemeSelect
                        name="colorLight"
                        label="Light palette"
                        options={themeVariants.color.light}
                        value={requested.color.light}
                        onChange={(light) =>
                            onChange({
                                ...requested,
                                color: { ...requested.color, light },
                            })
                        }
                    />
                    <ThemeSelect
                        name="colorDark"
                        label="Dark palette"
                        options={themeVariants.color.dark}
                        value={requested.color.dark}
                        onChange={(dark) =>
                            onChange({
                                ...requested,
                                color: { ...requested.color, dark },
                            })
                        }
                    />
                    <ThemeSelect
                        name="spacing"
                        label="Spacing"
                        options={themeVariants.spacing}
                        value={requested.spacing}
                        onChange={(spacing) =>
                            onChange({ ...requested, spacing })
                        }
                    />
                    <ThemeSelect
                        name="shape"
                        label="Shape"
                        options={themeVariants.shape}
                        value={requested.shape}
                        onChange={(shape) => onChange({ ...requested, shape })}
                    />
                    <ThemeSelect
                        name="typography"
                        label="Typography"
                        options={themeVariants.typography}
                        value={requested.typography}
                        onChange={(typography) =>
                            onChange({ ...requested, typography })
                        }
                    />
                </Grid>
                <output>
                    <Text as="span" size="small">
                        {retry
                            ? 'Theme failed to load.'
                            : isPending
                              ? 'Applying theme…'
                              : `Active: ${activeName} · ${active.colorMode} mode`}
                    </Text>
                </output>
                {retry && <Button onClick={retry}>Retry loading theme</Button>}
            </Stack>
        </aside>
    );
}
