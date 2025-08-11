import React from 'react'

import { 
    ExternalLinkIcon, 
    FilePenIcon, 
    MoreVertical, 
    TrashIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import RemoveDialog from '@/components/shared/remove-dialog'
import RenameDialog from '@/components/shared/rename-dialog'
import { Id } from '../../../../convex/_generated/dataModel'
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

interface DocumentMenuProps {
    documentId: Id<"documents">,
    title: string,
    onNewTab: (id: Id<"documents">) => void,
}

const DocumentMenu = ({
    documentId,
    title,
    onNewTab
}: DocumentMenuProps) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className='rounded-full'
                >
                    <MoreVertical className='size-4' />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem
                    onClick={() => onNewTab(documentId)}
                >
                    <ExternalLinkIcon className='size-4 mr-2 text-blue-500' />
                    Open in new tab
                </DropdownMenuItem>
                <RenameDialog 
                    documentId={documentId}
                    initialTitle={title}
                >
                    <DropdownMenuItem 
                        onSelect={(e) => e.preventDefault()}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <FilePenIcon className='size-4 mr-2 text-black' />
                        Rename
                    </DropdownMenuItem>
                </RenameDialog>
                <RemoveDialog documentId={documentId}>
                    <DropdownMenuItem 
                        onSelect={(e) => e.preventDefault()}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <TrashIcon className='size-4 mr-2 text-red-500' />
                        Remove
                    </DropdownMenuItem>
                </RemoveDialog>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default DocumentMenu