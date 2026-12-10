import Label from '@precursor/label';

export default function Example() {
    return (
        <>
            <Label htmlFor="project-name">Project name</Label>
            <input id="project-name" />
        </>
    );
}
