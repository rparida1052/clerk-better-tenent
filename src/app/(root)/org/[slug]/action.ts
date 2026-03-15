"use server"

import prismaClient from "@/lib/db"

export const createBlog = async (title: string, content: string, organizationId: string) => {
    const blog = await prismaClient.blog.create({
        data: {
            title,
            content,
            organizationId
        }
    })
    return blog
}