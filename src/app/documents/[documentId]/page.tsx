import React from 'react'

import { auth } from '@clerk/nextjs/server';
import { preloadQuery } from 'convex/nextjs';

import { Document } from './_components/document';
import { Id } from '../../../../convex/_generated/dataModel';
import { api } from '../../../../convex/_generated/api';

interface DocumentIdPageProps {
    params: Promise<{ documentId: Id<"documents"> }>;
}

const DocumentIdPage = async ({ params }: DocumentIdPageProps) => {
    const { documentId } = await params;

    const { getToken } = await auth();
    const token = await getToken({ template: "convex" }) ?? undefined;

    if (!token) {
        throw new Error("Unauthorized");
    };

    const preloadedDocument = await preloadQuery(
        api.documents.getDocumentById,
        { id: documentId },
        { token: token },
    );

    if (!preloadedDocument) {
        throw new Error("Document not found");
    };

    return (
        <Document preloadedDocument={preloadedDocument}/>
    )
}

export default DocumentIdPage