import Select from '@precursor/select';
import Label from '@precursor/label';
import Stack from '@precursor/stack';
import Text from '@precursor/text';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;
const states = [
    [undefined, 'Default'],
    ['success', 'Success'],
    ['warning', 'Warning'],
    ['error', 'Error'],
] as const;

function Options() {
    return (
        <>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
        </>
    );
}

export default function Example() {
    return (
        <Stack gap="m">
            <Stack gap="xs">
                <Text as="strong">Sizes</Text>
                {sizes.map(([size, label]) => (
                    <Stack key={size} gap="xxs">
                        <Label htmlFor={'select-' + size}>{label}</Label>
                        <Select
                            id={'select-' + size}
                            name={'select-' + size}
                            size={size}
                            defaultValue="system"
                        >
                            <Options />
                        </Select>
                    </Stack>
                ))}
            </Stack>
            <Stack gap="xs">
                <Text as="strong">States</Text>
                {states.map(([state, label]) => (
                    <Stack key={label} gap="xxs">
                        <Label htmlFor={'select-' + label}>{label}</Label>
                        <Select
                            id={'select-' + label}
                            name={'select-' + label}
                            state={state}
                            defaultValue="system"
                        >
                            <Options />
                        </Select>
                    </Stack>
                ))}
                <Stack gap="xxs">
                    <Label htmlFor="select-disabled">Disabled</Label>
                    <Select
                        id={'select-disabled'}
                        name={'select-disabled'}
                        disabled
                        defaultValue="system"
                    >
                        <Options />
                    </Select>
                </Stack>
            </Stack>
        </Stack>
    );
}
