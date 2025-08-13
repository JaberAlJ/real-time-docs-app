import React from 'react'
import Editor from './_components/editor';
import EditorToolbar from './_components/editor-toolbar';
import EditorNavbar from './_components/navbar/editor-navbar';
import { Room } from './_components/liveblocks/room';

type Props = {
    params: Promise<{ documentId: string }>
}

const DocumentIdPage = async ({ params }: Props) => {
    const { documentId } = await params;

    return (
        <Room>
            <div className='min-h-screen bg-[#FAFBFD]'>
                <div className='flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#FAFBFD] print:hidden'>
                    <EditorNavbar />
                    <EditorToolbar />
                </div>
                <div className='pt-[114px] print:pt-0'>
                    <Editor />
                </div>
            </div>
        </Room>
    )
}

export default DocumentIdPage