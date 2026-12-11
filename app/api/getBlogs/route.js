import { readLanguage } from '@/libs/language'

import { NextResponse } from 'next/server'
import {
     createBlog,
     deleteBlogById,
     findBlogBySlug,
     listBlogsByLanguage,
     updateBlogById,
} from '@/repositories/blogRepository'
import { authenticate } from '@/middleware/auth'
import { writeFailure } from '@/libs/writeFailure'

export async function GET(request) {
     const searchParams = (request.nextUrl.searchParams)
     const { language, response: badLanguage } = readLanguage(searchParams)
     if (badLanguage) return badLanguage
     
     const data = await listBlogsByLanguage(language)
     return NextResponse.json({ data:data }, { status: 200 })         
}

export async function POST(request) {
     try {
          await authenticate(request)
          const req = await request.json()                  
          const blog = await createBlog(req);
          return NextResponse.json({ success: true, data: blog }, { status: 201 });
     } catch (error) {
          console.log(error.message)
          return writeFailure(error);
     }     
}

export async function DELETE(request) {
     try {
          await authenticate(request)
          const req = await request.json()
          const documentId = req.id || req._id
          const blog = await deleteBlogById(documentId);
          return NextResponse.json({ success: true, data: blog }, { status: 200 });
     } catch (error) {
          return writeFailure(error);
     }     
}

export async function PATCH(request) {
     try {
          await authenticate(request)
          const req = await request.json()
          const documentId = req.id || req._id

          const existingBlog = await findBlogBySlug(req.slug);

          if (existingBlog && existingBlog.id !== documentId) {
               return NextResponse.json({ success: false, error: 'Slug already exists. Please choose a different slug.' }, { status: 400 });
          }          

          const blog = await updateBlogById(documentId, req)
          return NextResponse.json({ success: true, data: blog }, { status: 200 });
     } catch (error) {
          console.log(error.message)
          return writeFailure(error);
     }     
}