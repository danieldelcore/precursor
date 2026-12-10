'use client';
import { useState } from 'react';
import {
    Pagination,
    PaginationButton,
    PaginationItem,
    PaginationLink,
} from '@precursor/pagination';
export default function Example() {
    const [page, setPage] = useState(1);
    return (
        <Pagination>
            <PaginationItem>
                <PaginationButton
                    disabled={page === 1}
                    onClick={() => setPage(1)}
                >
                    Previous
                </PaginationButton>
            </PaginationItem>
            <PaginationItem>
                <PaginationButton
                    label="Page 1"
                    current={page === 1}
                    onClick={() => setPage(1)}
                >
                    1
                </PaginationButton>
            </PaginationItem>
            <PaginationItem>
                <PaginationButton
                    label="Page 2"
                    current={page === 2}
                    onClick={() => setPage(2)}
                >
                    2
                </PaginationButton>
            </PaginationItem>
            <PaginationItem>
                <PaginationLink href="#example">Examples</PaginationLink>
            </PaginationItem>
        </Pagination>
    );
}
