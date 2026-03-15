import prismaClient from '@/lib/db';
import { clerkClient } from '@clerk/nextjs/server';
import React from 'react'

interface Params {
  subdomain: string;
}
const SubDomainPage = async ({params}:{params: Promise<Params>}) => {
  const {subdomain} = await params;
  const client = await clerkClient();
  const organisationId = await client.organizations.getOrganization({slug: subdomain})
  const blogs = await prismaClient.blog.findMany({
    where:{
      organizationId: organisationId.id
    }
  })
  return (
    <div>
      <h1>{subdomain}  Blogs</h1>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id} className='fgap-2 border p-2 grid grid-cols-2 '>
            <div >
              <div>
              <h2>{blog.title}</h2>
              <p>{blog.content}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SubDomainPage