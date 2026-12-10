import Input from '@precursor/input';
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

export default function Example() {
    return (
        <Stack gap="m">
            <Stack gap="xs">
                <Text as="strong">Sizes</Text>
                {sizes.map(([size, label]) => (
                    <Stack key={size} gap="xxs">
                        <Label htmlFor={'input-' + size}>{label}</Label>
                        <Input
                            id={'input-' + size}
                            name={'input-' + size}
                            size={size}
                            placeholder="Enter a value"
                        />
                    </Stack>
                ))}
            </Stack>
            <Stack gap="xs">
                <Text as="strong">States</Text>
                {states.map(([state, label]) => (
                    <Stack key={label} gap="xxs">
                        <Label htmlFor={'input-' + label}>{label}</Label>
                        <Input
                            id={'input-' + label}
                            name={'input-' + label}
                            state={state}
                            aria-invalid={state === 'error'}
                            placeholder="Enter a value"
                        />
                    </Stack>
                ))}
                <Stack gap="xxs">
                    <Label htmlFor="input-disabled">Disabled</Label>
                    <Input
                        id={'input-disabled'}
                        name={'input-disabled'}
                        disabled
                        placeholder="Unavailable"
                    />
                </Stack>
            </Stack>
        </Stack>
    );
}
