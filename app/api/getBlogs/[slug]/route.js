import { readLanguage } from '@/libs/language'
import { NextResponse } from 'next/server'
import {
     getBlogBySlugAndLanguage,
     updateBlogBySlug,
} from '@/repositories/blogRepository'
import { authenticate } from '@/middleware/auth'
import { writeFailure } from '@/libs/writeFailure'

export async function GET(req, { params }) {
    const searchParams = (req.nextUrl.searchParams)
    const { language, response: badLanguage } = readLanguage(searchParams)
    if (badLanguage) return badLanguage
    const { slug } = await params

     const data = await getBlogBySlugAndLanguage(slug, language)
     return NextResponse.json({ data:data }, { status: 200 })
}

export async function PATCH(request, { params }) {
     try {
          await authenticate(request)
          const req = await request.json()
          const { slug } = await params
          const blog = await updateBlogBySlug(slug, req)
          return NextResponse.json({ success: true, data: blog }, { status: 200 });
     } catch (error) {
          console.log(error.message)
          return writeFailure(error);
     }     
}