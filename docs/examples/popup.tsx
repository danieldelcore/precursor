import Popup from '@precursor/popup';
import Button from '@precursor/button';
export default function Example() {
    return (
        <>
            <Button popoverTarget="details-popup">Details</Button>
            <Popup id="details-popup" label="Details">
                <p>Changes are saved automatically.</p>
            </Popup>
        </>
    );
}
