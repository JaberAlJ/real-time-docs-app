# Real Time Docs App

```bash
# Install shadcn ui dependencies
npx shadcn@latest init
npx shadcn@latest add --all

# Install tiptap dependencies
npm install @tiptap/react@2.10.2  @tiptap/pm@2.10.2  @tiptap/starter-kit@2.10.2 

# Install Tiptap extensions
npm install @tiptap/extension-task-list@2.10.2 @tiptap/extension-task-item@2.10.2 @tiptap/extension-table@2.10.2 @tiptap/extension-table-row@2.10.2 @tiptap/extension-table-header@2.10.2 @tiptap/extension-table-cell@2.10.2 @tiptap/extension-image@2.10.2 tiptap-extension-resize-image@1.2.1 @tiptap/extension-underline@2.10.2 @tiptap/extension-text-style@2.10.2 @tiptap/extension-font-family@2.10.2 @tiptap/extension-heading@2.10.2 @tiptap/extension-highlight@2.10.2 @tiptap/extension-color@2.10.2 @tiptap/extension-link@2.10.2 @tiptap/extension-text-align@2.10.2 --legacy-peer-deps

# Install Zustand for state management
npm install zustand

# Install React-Color
npm install react-color
npm install --save @types/react-color

# Install React-Icons
npm install react-icons

# Install nuqs for search params state
npm install nuqs

# Install the Convex client and server library
npm install convex

# Set up a Convex dev deployment
npx convex dev

# Install @clerk/nextjs
npm install @clerk/nextjs

# Install Liveblocks, required Tiptap extension and Protocols
npm install @liveblocks/client@2.12.2 @liveblocks/react@2.12.2 @liveblocks/react-ui@2.12.2 @liveblocks/react-tiptap@2.12.2 --legacy-peer-deps
npm install @tiptap/extension-collaboration@2.10.2 @tiptap/extension-collaboration-cursor@2.10.2 --legacy-peer-deps
npm install y-protocols --legacy-peer-deps

# Initialize the liveblocks.config.ts file
npx create-liveblocks-app@2.20240816.0 --init --framework react
```