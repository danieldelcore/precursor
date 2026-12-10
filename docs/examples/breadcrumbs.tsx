import {
    Breadcrumbs,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
} from '@precursor/breadcrumbs';
export default function Example() {
    return (
        <Breadcrumbs>
            <BreadcrumbItem>
                <BreadcrumbLink href="/precursor/docs/">
                    Precursor
                </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
                <BreadcrumbLink href="/precursor/docs/components/">
                    Components
                </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumbs</BreadcrumbPage>
            </BreadcrumbItem>
        </Breadcrumbs>
    );
}
