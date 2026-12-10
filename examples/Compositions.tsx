import { useEffect, useId, useState } from 'react';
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
    Trace,
    TraceStep,
} from '@precursor/chat';
import { CodeBlock } from '@precursor/code';
import { EmptyState } from '@precursor/empty-state';
import { Field } from '@precursor/field';
import Heading from '@precursor/heading';
import Label from '@precursor/label';
import Panel from '@precursor/panel';
import { Progress } from '@precursor/progress';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import TextArea from '@precursor/textarea';

import {
    AccordionExample,
    AspectRatioExample,
    BreadcrumbsExample,
    CollapsibleExample,
    FieldExample,
    FileIcon,
    PageControls,
    UserCardExample,
} from './ComponentExamples';

const reply =
    'Compose a conversation from independently themed parts. Give the thread a scrollable viewport, group each turn with its author, and let the composer delegate sending to the app.';
const replyWords = reply.split(' ');
const exampleCode =
    '<ChatMessage variant="user">\n    <ChatMessageAuthor>You</ChatMessageAuthor>\n    <ChatBubble>What should we build?</ChatBubble>\n</ChatMessage>';
const presetPrompt = 'How would you assemble a conversation view?';

interface Turn {
    id: number;
    prompt: string;
    attachment: boolean;
    words: number;
    state: 'streaming' | 'stopped' | 'complete';
}

export function ConversationExample() {
    const inputId = useId();
    const [turns, setTurns] = useState<Turn[]>([]);
    const [draft, setDraft] = useState('');
    const [attachment, setAttachment] = useState(false);
    const last = turns.at(-1);
    const activeId = last?.state === 'streaming' ? last.id : undefined;

    useEffect(() => {
        if (activeId === undefined) return;
        const interval = window.setInterval(() => {
            setTurns((current) =>
                current.map((turn) => {
                    if (turn.id !== activeId || turn.state !== 'streaming')
                        return turn;
                    const words = Math.min(replyWords.length, turn.words + 2);
                    return {
                        ...turn,
                        words,
                        state:
                            words === replyWords.length
                                ? 'complete'
                                : 'streaming',
                    };
                }),
            );
        }, 90);
        return () => window.clearInterval(interval);
    }, [activeId]);

    function send() {
        const prompt = draft.trim();
        if (!prompt || activeId !== undefined) return;
        setTurns((current) => [
            ...current,
            {
                id: current.length,
                prompt,
                attachment,
                state: 'streaming',
                words: 0,
            },
        ]);
        setDraft('');
        setAttachment(false);
    }

    function updateLast(state: 'streaming' | 'stopped') {
        setTurns((current) =>
            current.map((turn, index) =>
                index === current.length - 1
                    ? {
                          ...turn,
                          state,
                          words: state === 'streaming' ? 0 : turn.words,
                      }
                    : turn,
            ),
        );
    }

    return (
        <Stack gap="s">
            <ChatThread>
                {turns.length === 0 ? (
                    <EmptyState>
                        <Heading as="h3" size="h4">
                            Start a conversation
                        </Heading>
                        <Text>Send a prompt to try the scripted reply.</Text>
                        <Button onClick={() => setDraft(presetPrompt)}>
                            Use example prompt
                        </Button>
                    </EmptyState>
                ) : (
                    turns.map(
                        ({
                            id,
                            prompt,
                            words,
                            state,
                            attachment: hasAttachment,
                        }) => (
                            <Stack key={id} gap="s">
                                <ChatMessage variant="user">
                                    <ChatMessageAuthor>You</ChatMessageAuthor>
                                    <ChatBubble variant="accent">
                                        <Text>{prompt}</Text>
                                    </ChatBubble>
                                    {hasAttachment && (
                                        <Attachment>
                                            <FileIcon />
                                            <span>theme-notes.md</span>
                                        </Attachment>
                                    )}
                                </ChatMessage>
                                <ChatMessage>
                                    <ChatMessageAuthor>
                                        Precursor Assistant
                                    </ChatMessageAuthor>
                                    <Trace>
                                        <TraceStep
                                            label="Read conversation request"
                                            status="complete"
                                        />
                                        <TraceStep
                                            label="Review component catalog"
                                            status={
                                                words > 5 ||
                                                state === 'complete'
                                                    ? 'complete'
                                                    : state === 'stopped'
                                                      ? 'failed'
                                                      : 'running'
                                            }
                                            duration={
                                                words > 5 ? '0.4 s' : undefined
                                            }
                                        >
                                            <Text>
                                                Found the thread, message,
                                                composer, and disclosure
                                                components.
                                            </Text>
                                        </TraceStep>
                                    </Trace>
                                    {(words > 0 || state !== 'streaming') && (
                                        <ChatBubble>
                                            {words > 0 && (
                                                <Text>
                                                    {replyWords
                                                        .slice(0, words)
                                                        .join(' ')}
                                                </Text>
                                            )}
                                            {state === 'complete' && (
                                                <>
                                                    <CodeBlock label="Conversation example">
                                                        {exampleCode}
                                                    </CodeBlock>
                                                    <Citation href="https://github.com/danieldelcore/precursor#component-design-rules">
                                                        1. Precursor component
                                                        design rules
                                                    </Citation>
                                                </>
                                            )}
                                            {state === 'stopped' && (
                                                <Text size="small">
                                                    Reply stopped.
                                                </Text>
                                            )}
                                        </ChatBubble>
                                    )}
                                    {state === 'stopped' && last?.id === id && (
                                        <Button
                                            onClick={() =>
                                                updateLast('streaming')
                                            }
                                        >
                                            Retry reply
                                        </Button>
                                    )}
                                </ChatMessage>
                            </Stack>
                        ),
                    )
                )}
            </ChatThread>
            <ChatComposer onSubmit={send}>
                <Field>
                    <Label htmlFor={inputId}>Message</Label>
                    <TextArea
                        id={inputId}
                        name="message"
                        size="s"
                        value={draft}
                        placeholder="Ask a question"
                        onChange={({ currentTarget }) =>
                            setDraft(currentTarget.value)
                        }
                    />
                </Field>
                <ChatComposerActions>
                    {attachment ? (
                        <Attachment>
                            <FileIcon />
                            <span>theme-notes.md</span>
                            <Button onClick={() => setAttachment(false)}>
                                Remove
                            </Button>
                        </Attachment>
                    ) : (
                        <Button onClick={() => setAttachment(true)}>
                            Attach sample file
                        </Button>
                    )}
                    {activeId !== undefined ? (
                        <Button onClick={() => updateLast('stopped')}>
                            Stop
                        </Button>
                    ) : (
                        <Button primary type="submit" disabled={!draft.trim()}>
                            Send
                        </Button>
                    )}
                </ChatComposerActions>
                <output>
                    {activeId !== undefined
                        ? 'Generating reply…'
                        : last?.state === 'complete'
                          ? 'Reply complete.'
                          : ''}
                </output>
            </ChatComposer>
        </Stack>
    );
}

export function DisclosureExample() {
    return (
        <Stack gap="s">
            <AccordionExample />
            <CollapsibleExample />
        </Stack>
    );
}

const pages = [
    'Review the theme assets.',
    'Check light and dark color slots.',
    'Preview the composition in Storybook.',
];

export function NavigationExample() {
    const [page, setPage] = useState(1);
    return (
        <Stack gap="m">
            <Heading as="h3" size="h4" id="release-workspace">
                Workspace
            </Heading>
            <BreadcrumbsExample workspaceHref="#release-workspace" />
            <Panel>
                <Stack gap="s">
                    <Heading as="h3" size="h4">
                        Release review
                    </Heading>
                    <Text>{pages[page - 1]}</Text>
                    <Progress
                        label="Review progress"
                        value={page}
                        max={pages.length}
                    />
                    <PageControls
                        page={page}
                        onChange={setPage}
                        total={pages.length}
                    />
                </Stack>
            </Panel>
            <UserCardExample />
            <FieldExample />
            <AspectRatioExample />
        </Stack>
    );
}
