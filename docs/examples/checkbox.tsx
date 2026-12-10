import Checkbox from '@precursor/checkbox';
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
        <Stack gap="s">
            <Stack gap="xxs">
                <Text as="strong">Sizes</Text>
                {sizes.map(([size, label]) => (
                    <Checkbox
                        key={size}
                        name={'size-' + size}
                        size={size}
                        label={label}
                    />
                ))}
            </Stack>
            <Stack gap="xxs">
                <Text as="strong">States</Text>
                {states.map(([state, label]) => (
                    <Checkbox
                        key={label}
                        name={'state-' + label}
                        state={state}
                        label={label}
                        defaultChecked
                    />
                ))}
                <Checkbox name="disabled" label="Disabled" disabled />
            </Stack>
        </Stack>
    );
}
