import { Fragment, useId, useState } from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@precursor/accordion';
import { AspectRatio } from '@precursor/aspect-ratio';
import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarImage,
} from '@precursor/avatar';
import {
    Breadcrumbs,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
} from '@precursor/breadcrumbs';
import Button from '@precursor/button';
import {
    Attachment,
    ChatBubble,
    ChatComposer,
    ChatComposerActions,
    ChatMessage,
    ChatMessageAuthor,
    ChatThread,
    Citation,
    ReasoningSummary,
    Trace,
    TraceStep,
} from '@precursor/chat';
import { CodeBlock } from '@precursor/code';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@precursor/collapsible';
import { EmptyState } from '@precursor/empty-state';
import { Field, FieldDescription, FieldError } from '@precursor/field';
import Heading from '@precursor/heading';
import Input from '@precursor/input';
import Label from '@precursor/label';
import Link from '@precursor/link';
import {
    Pagination,
    PaginationButton,
    PaginationItem,
} from '@precursor/pagination';
import Panel from '@precursor/panel';
import { Progress } from '@precursor/progress';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import TextArea from '@precursor/textarea';
import { Tooltip } from '@precursor/tooltip';
import { UserCard, UserCardBody } from '@precursor/user-card';

export function FileIcon() {
    return (
        <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
        >
            <path d="M4 1.5h5l3.5 3.5v9.5H4zM9 1.5V5h3.5" />
        </svg>
    );
}

export function AccordionExample() {
    return (
        <Accordion type="single">
            <AccordionItem defaultOpen>
                <AccordionTrigger>What is a theme?</AccordionTrigger>
                <AccordionContent>
                    <Text>
                        A set of independently selected color, spacing, shape,
                        and typography palettes.
                    </Text>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem>
                <AccordionTrigger>
                    Where do the tokens come from?
                </AccordionTrigger>
                <AccordionContent>
                    <Text>
                        Style Dictionary generates the CSS custom properties at
                        build time.
                    </Text>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem>
                <AccordionTrigger>How are styles loaded?</AccordionTrigger>
                <AccordionContent>
                    <Text>
                        The theme provider loads and applies the selected
                        palettes.
                    </Text>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}

export function CollapsibleExample() {
    return (
        <Collapsible>
            <CollapsibleTrigger>Build command</CollapsibleTrigger>
            <CollapsibleContent>
                <CodeBlock label="Terminal">yarn build</CodeBlock>
            </CollapsibleContent>
        </Collapsible>
    );
}

export function UserCardExample() {
    return (
        <UserCard>
            <Avatar>
                <AvatarImage src="storybook-avatar.jpg" alt="" />
                <AvatarFallback>
                    <span aria-hidden="true">D</span>
                </AvatarFallback>
            </Avatar>
            <UserCardBody>
                <Text as="strong">Daniel</Text>
                <Text size="small">Design systems reviewer</Text>
            </UserCardBody>
            <Text size="small">Maintainer</Text>
        </UserCard>
    );
}

export function AspectRatioExample() {
    return (
        <AspectRatio ratio="wide">
            <img src="logo-large-alt.png" alt="Precursor wordmark" />
        </AspectRatio>
    );
}

export function BreadcrumbsExample({
    workspaceHref = '#breadcrumbs',
}: { workspaceHref?: string } = {}) {
    return (
        <Breadcrumbs>
            <BreadcrumbItem>
                <BreadcrumbLink href={workspaceHref}>Workspace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
                <BreadcrumbPage>Release review</BreadcrumbPage>
            </BreadcrumbItem>
        </Breadcrumbs>
    );
}

export function FieldExample() {
    const [email, setEmail] = useState('aki.example.com');
    const inputId = useId();
    const descriptionId = useId();
    const errorId = useId();
    const invalid = !email.includes('@');
    return (
        <Field>
            <Label htmlFor={inputId}>Review email</Label>
            <Input
                name="email"
                id={inputId}
                type="email"
                value={email}
                state={invalid ? 'error' : undefined}
                aria-invalid={invalid}
                aria-describedby={
                    invalid ? descriptionId + ' ' + errorId : descriptionId
                }
                onChange={({ currentTarget }) => setEmail(currentTarget.value)}
            />
            <FieldDescription id={descriptionId}>
                Release notes go to this address.
            </FieldDescription>
            <FieldError
                id={errorId}
                messages={invalid ? 'Enter an email address.' : undefined}
            />
        </Field>
    );
}

export function PageControls({
    page,
    total,
    onChange,
}: {
    page: number;
    total: number;
    onChange: (page: number) => void;
}) {
    return (
        <Pagination>
            <PaginationItem>
                <PaginationButton
                    disabled={page === 1}
                    onClick={() => onChange(page - 1)}
                >
                    Previous
                </PaginationButton>
            </PaginationItem>
            {Array.from({ length: total }, (_, index) => (
                <PaginationItem key={index + 1}>
                    <PaginationButton
                        label={`Page ${index + 1}`}
                        current={page === index + 1}
                        onClick={() => onChange(index + 1)}
                    >
                        {index + 1}
                    </PaginationButton>
                </PaginationItem>
            ))}
            <PaginationItem>
                <PaginationButton
                    disabled={page === total}
                    onClick={() => onChange(page + 1)}
                >
                    Next
                </PaginationButton>
            </PaginationItem>
        </Pagination>
    );
}

function PaginationExample() {
    const [page, setPage] = useState(1);
    return <PageControls page={page} total={3} onChange={setPage} />;
}

function ProgressExample() {
    return (
        <Stack gap="m">
            <Stack gap="xs">
                <Text size="small">Uploading files · 65%</Text>
                <Progress label="Uploading files" value={65} />
            </Stack>
            <Stack gap="xs">
                <Text size="small">Preparing preview</Text>
                <Progress label="Preparing preview" />
            </Stack>
        </Stack>
    );
}

function ChatThreadExample() {
    return (
        <ChatThread label="Example thread">
            {Array.from({ length: 12 }, (_, index) => (
                <Text key={index}>Message {index + 1}</Text>
            ))}
        </ChatThread>
    );
}

function ChatMessageExample() {
    return (
        <Stack gap="s">
            <ChatMessage variant="user">
                <ChatMessageAuthor>You</ChatMessageAuthor>
                <Text>Which palettes are available?</Text>
            </ChatMessage>
            <ChatMessage>
                <ChatMessageAuthor>Precursor Assistant</ChatMessageAuthor>
                <Text>Choose a preset in the Theme sidebar.</Text>
            </ChatMessage>
        </Stack>
    );
}

function ChatComposerExample() {
    const id = useId();
    const [draft, setDraft] = useState('');
    const [sent, setSent] = useState('');
    return (
        <ChatComposer
            onSubmit={() => {
                setSent(draft.trim());
                setDraft('');
            }}
        >
            <Label htmlFor={id}>Message</Label>
            <TextArea
                id={id}
                name="message"
                size="s"
                value={draft}
                onChange={({ currentTarget }) => setDraft(currentTarget.value)}
            />
            <ChatComposerActions>
                <Button type="submit" primary disabled={!draft.trim()}>
                    Send
                </Button>
            </ChatComposerActions>
            {sent && <output>Sent: {sent}</output>}
        </ChatComposer>
    );
}

export function AvatarGroupExample() {
    return (
        <AvatarGroup label="Reviewers">
            <Avatar>
                <AvatarImage src="storybook-avatar.jpg" alt="Daniel" />
                <AvatarFallback label="Daniel">D</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback label="Maya Chen">MC</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback label="Adi Okafor">AO</AvatarFallback>
            </Avatar>
        </AvatarGroup>
    );
}

const examples = [
    { id: 'accordion', title: 'Accordion', preview: <AccordionExample /> },
    {
        id: 'collapsible',
        title: 'Collapsible',
        preview: <CollapsibleExample />,
    },
    {
        id: 'breadcrumbs',
        title: 'Breadcrumbs',
        preview: <BreadcrumbsExample />,
    },
    { id: 'pagination', title: 'Pagination', preview: <PaginationExample /> },
    { id: 'progress', title: 'Progress', preview: <ProgressExample /> },
    {
        id: 'aspect-ratio',
        title: 'Aspect Ratio',
        preview: <AspectRatioExample />,
    },
    { id: 'user-card', title: 'User Card', preview: <UserCardExample /> },
    {
        id: 'avatar-group',
        title: 'Avatar Group',
        preview: <AvatarGroupExample />,
    },
    { id: 'field', title: 'Field', preview: <FieldExample /> },
    {
        id: 'empty-state',
        title: 'Empty State',
        preview: (
            <EmptyState>
                <Heading as="h3" size="h4">
                    No messages yet
                </Heading>
                <Text>New messages will appear here.</Text>
            </EmptyState>
        ),
    },
    { id: 'chat-thread', title: 'Chat Thread', preview: <ChatThreadExample /> },
    {
        id: 'chat-message',
        title: 'Chat Message',
        preview: <ChatMessageExample />,
    },
    {
        id: 'chat-bubble',
        title: 'Chat Bubble',
        preview: (
            <Stack gap="xs">
                <ChatBubble>Here is a neutral bubble.</ChatBubble>
                <ChatBubble variant="accent">
                    Here is an accent bubble.
                </ChatBubble>
            </Stack>
        ),
    },
    {
        id: 'chat-composer',
        title: 'Chat Composer',
        preview: <ChatComposerExample />,
    },
    {
        id: 'reasoning-summary',
        title: 'Reasoning Summary',
        preview: (
            <ReasoningSummary>
                <Text>
                    Reviewed the available palettes and selected the closest
                    match.
                </Text>
            </ReasoningSummary>
        ),
    },
    {
        id: 'trace',
        title: 'Trace',
        preview: (
            <Trace>
                <TraceStep
                    label="Read theme tokens"
                    status="complete"
                    duration="0.4 s"
                >
                    <Text>Read the selected light and dark palettes.</Text>
                </TraceStep>
                <TraceStep label="Render previews" status="running" />
                <TraceStep label="Load archived examples" status="failed" />
            </Trace>
        ),
    },
    {
        id: 'attachment',
        title: 'Attachment',
        preview: (
            <Attachment>
                <FileIcon />
                <span>theme-notes.md</span>
            </Attachment>
        ),
    },
    {
        id: 'citation',
        title: 'Citation',
        preview: <Citation href="#typography">1. Typography</Citation>,
    },
    {
        id: 'code-block',
        title: 'Code Block',
        preview: <CodeBlock label="Terminal">yarn tokens:build</CodeBlock>,
    },
    {
        id: 'link',
        title: 'Link',
        preview: <Link href="#buttons">See button sizes</Link>,
    },
    {
        id: 'tooltip',
        title: 'Tooltip',
        preview: (
            <Tooltip trigger={<Button>Export report</Button>}>
                Downloads a CSV of the current view.
            </Tooltip>
        ),
    },
];

export function AdditionalComponentExamples() {
    return examples.map(({ id, title, preview }) => (
        <Fragment key={id}>
            <Heading id={id}>{title}</Heading>
            <Panel>{preview}</Panel>
        </Fragment>
    ));
}
