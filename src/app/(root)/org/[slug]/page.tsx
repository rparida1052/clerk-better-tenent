'use client'
import React, { useState } from 'react'
import { createBlog } from './action'
import { useOrganization } from '@clerk/nextjs'

const BlogForm: React.FC = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const selectedOrganization = useOrganization()
    console.log(selectedOrganization?.organization?.id)
    
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if(!selectedOrganization?.organization?.id) {
      return
    }
    // Handle submit logic here (e.g. call an API)
    console.log({ title, content })
    createBlog(title, content, selectedOrganization?.organization?.id)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2 text-black"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-sm font-medium text-gray-700">
          Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your blog content here..."
          rows={6}
          className="resize-y rounded-md border border-gray-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2 text-black"
          required
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Publish
      </button>
    </form>
  )
}

const OrgLandingPage: React.FC = () => {
  return (
    <main className="flex h-screen flex-col items-center justify-start gap-8 p-8">
      <h1 className="text-2xl font-semibold">Org Blog Page</h1>
      <BlogForm />
    </main>
  )
}

export default OrgLandingPage