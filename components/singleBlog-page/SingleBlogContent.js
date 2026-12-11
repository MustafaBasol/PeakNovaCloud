import React from 'react'
import parse from 'html-react-parser';
import Image from 'next/image';
import { publicSrc } from '@/libs/imageSrc';
import { sanitizeBlogHtml } from '@/libs/blogContent';
import '@/components/blog-prose/blog-prose.css';

export default function SingleBlogContent({ blog }) {
    if (blog.type === 'html') {
        return <div className='blog-prose p-4 w-full md:w-5/6 mx-auto' dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(blog.html) }} />
    }

    const content = sanitizeBlogHtml(typeof blog.content === 'string' ? blog.content : '')
    const image = publicSrc(blog.imageUrl)

  return (
    <div className='flex flex-col para-tag gap-8'>
        {
            blog.type === 'text'
            ?
                <div className='p-4'>
                    <h3 className='font-semibold text-lg md:text-xl'>{blog.title}</h3>
                    <div className='text-sm md:text-base leading-relaxed'>{parse(content)}</div>
                </div>
            :
            <div className='p-4 flex flex-col gap-2 w-full md:w-5/6 mx-auto'>
                {image ? (
                <div className='w-full'>
                    {/* unoptimized: the link may point at any host, not only the ones next/image allows */}
                    <Image
                        src={image}
                        unoptimized
                        sizes='100vw'
                        width={16}
                        height={9}
                        style={{ width: '100%', height: 'auto' }}
                        alt={blog.caption || ''}
                    />
                </div>
                ) : null}
                <h6 className='text-center'>{blog.caption}</h6>
            </div>
        }
    </div>
  )
}
