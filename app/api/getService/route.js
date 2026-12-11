import { readLanguage } from '@/libs/language'

import { NextResponse } from 'next/server'
import {
     deleteServicePageById,
     listServicesByLanguage,
     updateServicePagesBySectionAndLanguage,
} from '@/repositories/serviceRepository'
import { authenticate } from '@/middleware/auth'
import { writeFailure } from '@/libs/writeFailure'

export async function GET(req) {
     const searchParams = (req.nextUrl.searchParams)
     const { language, response: badLanguage } = readLanguage(searchParams)
     if (badLanguage) return badLanguage

     const data = await listServicesByLanguage(language)
     
     return NextResponse.json({ data:data }, { status: 200 })    
}


export async function DELETE(request) {
     try {
          await authenticate(request)
          const req = await request.json()
          const documentId = req.id || req._id
          const service = await deleteServicePageById(documentId);
          return NextResponse.json({ success: true, data: service }, { status: 200 });
     } catch (error) {
          return writeFailure(error);
     }     
}

export async function PATCH(request) {
     try {
          await authenticate(request)
          const req = await request.json()          
          const page = await updateServicePagesBySectionAndLanguage(req.section, req.language, req)
          return NextResponse.json({ success: true, data: page }, { status: 200 });
     } catch (error) {
          return writeFailure(error);
     }     
}