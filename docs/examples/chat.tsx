'use client';
import { useId, useState } from 'react';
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
import Button from '@precursor/button';
import Stack from '@precursor/stack';
import TextArea from '@precursor/textarea';
export default function Example() {
    const id = useId();
    const [draft, setDraft] = useState('');
    const [messages, setMessages] = useState<string[]>([]);
    return (
        <Stack gap="s">
            <ChatThread>
                <ChatMessage variant="user">
                    <ChatMessageAuthor>You</ChatMessageAuthor>
                    <ChatBubble variant="accent">What can I build?</ChatBubble>
                    <Attachment>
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
                        <span>brief.md</span>
                    </Attachment>
                </ChatMessage>
                <ChatMessage>
                    <ChatMessageAuthor>Assistant</ChatMessageAuthor>
                    <Trace>
                        <TraceStep
                            label="Thought for 53 seconds"
                            status="complete"
                            icon={
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M8 4a2 2 0 0 0-3.8-.9A2.5 2.5 0 0 0 2.6 7a2.4 2.4 0 0 0 .65 4.2A2.4 2.4 0 0 0 8 12.5V4Zm0 0a2 2 0 0 1 3.8-.9A2.5 2.5 0 0 1 13.4 7a2.4 2.4 0 0 1-.65 4.2A2.4 2.4 0 0 1 8 12.5M5 7c0 1 .5 1.75 1.5 2M11 7c0 1-.5 1.75-1.5 2" />
                                </svg>
                            }
                        />
                        <TraceStep
                            label="Read the foundations guide"
                            status="complete"
                            duration="0.2 s"
                            icon={
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="4.5" cy="9.5" r="2.5" />
                                    <circle cx="11.5" cy="9.5" r="2.5" />
                                    <path d="M7 9a1.4 1.4 0 0 1 2 0M2.1 8.8l1.2-4a1 1 0 0 1 1-.7h.5m9.1 4.7-1.2-4a1 1 0 0 0-1-.7h-.5" />
                                </svg>
                            }
                        >
                            Found layout and theming examples.
                        </TraceStep>
                        <TraceStep label="Check recipes" status="running" />
                        <TraceStep
                            label="Load archived examples"
                            status="failed"
                        />
                    </Trace>
                    <ChatBubble>
                        Start with a theme and a few primitives.{' '}
                        <Citation href="https://danieldelcore.github.io/precursor/docs/foundations/">
                            Foundations
                        </Citation>
                    </ChatBubble>
                </ChatMessage>
                {messages.map((message, index) => (
                    <ChatMessage key={index} variant="user">
                        <ChatMessageAuthor>You</ChatMessageAuthor>
                        <ChatBubble variant="accent">{message}</ChatBubble>
                    </ChatMessage>
                ))}
            </ChatThread>
            <ChatComposer
                onSubmit={() => {
                    if (draft.trim()) {
                        setMessages([...messages, draft.trim()]);
                        setDraft('');
                    }
                }}
            >
                <label htmlFor={id}>Message</label>
                <TextArea
                    id={id}
                    name="message"
                    value={draft}
                    onChange={(event) => setDraft(event.currentTarget.value)}
                    size="s"
                />
                <ChatComposerActions>
                    <Button primary type="submit" disabled={!draft.trim()}>
                        Send
                    </Button>
                </ChatComposerActions>
            </ChatComposer>
        </Stack>
    );
}
