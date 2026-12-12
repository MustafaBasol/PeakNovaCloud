import React from 'react'
import Image from 'next/image'
import FooterUsefulLinks from './FooterUsefulLinks'
import FooterContact from './FooterContact'
import Link from 'next/link'
import CookieSettingsButton from '@/components/analytics/CookieSettingsButton'
import { gaId } from '@/libs/analytics'
import { getLocale } from 'next-intl/server'
  
export default async function Footer({ color }) {

    const locale = await getLocale()
    
  return (
    <div className='h-max' style={{ backgroundColor:color }}>
        <div className='flex flex-col sm:flex-row items-center sm:items-start gap-4 justify-evenly p-8'>
            <FooterUsefulLinks locale={locale} />
            <FooterContact />            
        </div>
        <hr className='w-5/6 border-gray-300 dark:border-gray-700' />
        <div className='flex flex-col md:flex-row justify-between items-center p-4 gap-2'>
            <div>
                <Image 
                    width={70}
                    height={70}
                    alt='logo'
                    src={'/logo.png'}
                />
            </div>
            {gaId() ? <CookieSettingsButton locale={locale} className='text-xs underline cursor-pointer' /> : null}
            <div>
                <Link className='text-xs text-center' href="https://storyset.com/online">illustrations by Storyset</Link>
            </div>
        </div>
    </div>
  )
}
