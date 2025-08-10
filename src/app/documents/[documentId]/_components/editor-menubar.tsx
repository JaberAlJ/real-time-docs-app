"use client"

import {
    BoldIcon,
    FileIcon,
    FileJsonIcon,
    FilePenIcon,
    FilePlusIcon,
    FileTextIcon,
    GlobeIcon,
    ItalicIcon,
    PrinterIcon,
    Redo2Icon,
    RemoveFormattingIcon,
    StrikethroughIcon,
    Table2Icon,
    TextIcon,
    TrashIcon,
    UnderlineIcon,
    Undo2Icon,
} from 'lucide-react'
import { BsFilePdf } from 'react-icons/bs'

import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarTrigger,
} from '@/components/ui/menubar'

const EditorMenubar = () => {
    return (
        <div className='flex'>
            <Menubar className='border-none bg-transparent shadow-none h-auto p-0'>
                <MenubarMenu>
                    <MenubarTrigger className='text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto'>
                        File
                    </MenubarTrigger>
                    <MenubarContent className='print:hidden'>
                        <MenubarSub>
                            <MenubarSubTrigger>
                                <FileIcon className='size-4 mr-2' />
                                Save
                            </MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem>
                                    <FileJsonIcon className='size-4 mr-2' />
                                    JSON
                                </MenubarItem>
                                <MenubarItem>
                                    <GlobeIcon className='size-4 mr-2' />
                                    HTML
                                </MenubarItem>
                                <MenubarItem>
                                    <BsFilePdf className='size-4 mr-2' />
                                    PDF
                                </MenubarItem>
                                <MenubarItem>
                                    <FileTextIcon className='size-4 mr-2' />
                                    Text
                                </MenubarItem>
                            </MenubarSubContent>
                        </MenubarSub>
                        <MenubarItem>
                            <FilePlusIcon className='size-4 mr-2' />
                            New Document
                        </MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem>
                            <FilePenIcon className='size-4 mr-2' />
                            Rename
                        </MenubarItem>
                        <MenubarItem>
                            <TrashIcon className='size-4 mr-2' />
                            Remove
                        </MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem onClick={() => window.print()}>
                            <PrinterIcon className='size-4 mr-2' />
                            Print <MenubarShortcut>⌘P</MenubarShortcut>
                        </MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger className='text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto'>
                        Edit
                    </MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem>
                            <Undo2Icon className='size-4 mr-2' />
                            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
                        </MenubarItem>
                        <MenubarItem>
                            <Redo2Icon className='size-4 mr-2' />
                            Redo <MenubarShortcut>⌘Y</MenubarShortcut>
                        </MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger className='text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto'>
                        Insert
                    </MenubarTrigger>
                    <MenubarContent>
                        <MenubarSub>
                            <MenubarSubTrigger>
                                <Table2Icon className='size-4 mr-2' />
                                Table
                            </MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem>
                                    <Table2Icon className='size-4 mr-2' />
                                    1 x 1
                                </MenubarItem>
                                <MenubarItem>
                                    <Table2Icon className='size-4 mr-2' />
                                    2 x 2
                                </MenubarItem>
                                <MenubarItem>
                                    <Table2Icon className='size-4 mr-2' />
                                    3 x 3
                                </MenubarItem>
                                <MenubarItem>
                                    <Table2Icon className='size-4 mr-2' />
                                    4 x 4
                                </MenubarItem>
                            </MenubarSubContent>
                        </MenubarSub>
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger className='text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto'>
                        Format
                    </MenubarTrigger>
                    <MenubarContent>
                        <MenubarSub>
                            <MenubarSubTrigger>
                                <TextIcon className='size-4 mr-2' />
                                Text
                            </MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem>
                                    <BoldIcon className='size-4 mr-2' />
                                    Bold <MenubarShortcut>⌘B</MenubarShortcut>
                                </MenubarItem>
                                <MenubarItem>
                                    <ItalicIcon className='size-4 mr-2' />
                                    Italic <MenubarShortcut>⌘I</MenubarShortcut>
                                </MenubarItem>
                                <MenubarItem>
                                    <UnderlineIcon className='size-4 mr-2' />
                                    Underline <MenubarShortcut>⌘U</MenubarShortcut>
                                </MenubarItem>
                                <MenubarItem>
                                    <StrikethroughIcon className='size-4 mr-2' />
                                    Strikethrough <MenubarShortcut>⌘D</MenubarShortcut>
                                </MenubarItem>
                            </MenubarSubContent>
                        </MenubarSub>
                        <MenubarSeparator />
                        <MenubarItem>
                            <RemoveFormattingIcon className='size-4 mr-2' />
                            Remove Formatting
                        </MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </div>
    )
}

export default EditorMenubar