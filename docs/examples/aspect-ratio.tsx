import { AspectRatio } from '@precursor/aspect-ratio';
import Inline from '@precursor/inline';
import Stack from '@precursor/stack';

const ratios = [
    ['square', '1:1'],
    ['standard', '4:3'],
    ['wide', '16:9'],
    ['portrait', '3:4'],
] as const;

export default function Example() {
    return (
        <Inline as="div" gap="s">
            {ratios.map(([ratio, label]) => (
                <div
                    key={ratio}
                    style={{ inlineSize: '8rem', maxInlineSize: '100%' }}
                >
                    <Stack gap="xxs">
                        <span>{label}</span>
                        <AspectRatio ratio={ratio}>
                            <img src="/precursor/docs/preview.jpg" alt="" />
                        </AspectRatio>
                    </Stack>
                </div>
            ))}
        </Inline>
    );
}
