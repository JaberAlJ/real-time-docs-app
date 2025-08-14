"use client"

import React from 'react'
import { Preloaded, usePreloadedQuery } from 'convex/react';

import { Room } from './liveblocks/room';
import EditorNavbar from './navbar/editor-navbar';
import EditorToolbar from './toolbar/editor-toolbar';
import Editor from './editor/editor';

import { api } from '../../../../../convex/_generated/api';

interface DocumentProps {
    preloadedDocument: Preloaded<typeof api.documents.getDocumentById>;
}

export const Document = ({ preloadedDocument }: DocumentProps) => {
    const document = usePreloadedQuery(preloadedDocument);
    return (
        <Room>
            <div className='min-h-screen bg-[#FAFBFD]'>
                <div className='flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#FAFBFD] print:hidden'>
                    <EditorNavbar data={document} />
                    <EditorToolbar />
                </div>
                <div className='pt-[114px] print:pt-0'>
                    <Editor initialContent={document.initialContent} />
                </div>
            </div>
        </Room>
    )
};