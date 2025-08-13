import React from 'react'

import { OrganizationSwitcher, UserButton } from '@clerk/nextjs'

import Image from 'next/image'
import Link from 'next/link'

import DocumentInput from './document-input'
import EditorMenubar from './editor-menubar'
import { Avatars } from './avatars'
import { Inbox } from './inbox'

import { Doc } from '../../../../../../convex/_generated/dataModel'

interface EditorNavbarProps {
  data: Doc<"documents">
};

const EditorNavbar = ({ data }: EditorNavbarProps) => {
  return (
    <nav className='flex items-center justify-between'>
      <div className='flex gap-2 items-center'>
        <Link href="/">
          <Image src="/logo.svg" alt="Logo" width={36} height={36} />
        </Link>
        <div className='flex flex-col' >
          <DocumentInput id={data._id} title={data.title} />
          <EditorMenubar data={data} />
        </div>
      </div>
      <div className="flex gap-3 items-center pl-6">
        <Avatars />
        <Inbox />
        <OrganizationSwitcher
          afterCreateOrganizationUrl="/"
          afterLeaveOrganizationUrl="/"
          afterSelectOrganizationUrl="/"
          afterSelectPersonalUrl="/"
        />
        <UserButton />
      </div>
    </nav>
  )
}

export default EditorNavbar