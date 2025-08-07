import React from 'react'
import Editor from './_components/editor';
import Toolbar from './_components/toolbar';

type Props = {
    params: Promise<{ documentId: string }>
}

const DocumentIdPage = async ({ params }: Props) => {
    const { documentId } = await params;

    return (
        <div className='min-h-screen bg-[#FAFBFD]'>
            <Toolbar />
            <Editor />
        </div>
    )
}

export default DocumentIdPage