'use client';

import {
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    Breadcrumbs,
} from '@precursor/breadcrumbs';
import Stack from '@precursor/stack';
import { Tab, TabList, TabPanel, Tabs } from '@precursor/tabs';

export default function ProjectNavigation() {
    return (
        <Stack gap="s">
            <Breadcrumbs>
                <BreadcrumbItem>
                    <BreadcrumbLink href="#project-navigation">
                        Workspace
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                    <BreadcrumbPage>Release review</BreadcrumbPage>
                </BreadcrumbItem>
            </Breadcrumbs>
            <Tabs defaultActive="summary">
                <TabList label="Project sections">
                    <Tab id="summary">Summary</Tab>
                    <Tab id="activity">Activity</Tab>
                </TabList>
                <TabPanel id="summary">
                    Two release checks are complete.
                </TabPanel>
                <TabPanel id="activity">
                    The release was updated this morning.
                </TabPanel>
            </Tabs>
        </Stack>
    );
}
