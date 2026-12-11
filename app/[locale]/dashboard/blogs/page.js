'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getBlogs } from '@/libs/utils';
import { useLocale } from 'next-intl';
import PopUpBlog from '@/components/dashboard/BlogPopUp';
import { createBlog, updateBlog, deleteBlog } from '@/libs/postUtils';
import { getEntityId } from '@/libs/entityId';

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [currentItem, setCurrentItem] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const locale = useLocale();

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true)
        const blogsData = await getBlogs(locale)
        setBlogs(blogsData.data)
        setLoading(false);
      } catch (err) {
        setFetchError(err.message || 'Failed to fetch data')
        setLoading(false)
      }
    }
    fetchBlogs()
  }, [locale])

  const updateItem = (item) => {
    setCurrentItem(item)
    setIsOpen(true)
    setError('')
  }

  const addItem = () => {
    setCurrentItem({ title: '', coverImage: '', language: locale, slug:'', summary:'', seo:{}, content:[] })
    setIsOpen(true)
    setError('')
  }

  const deleteItem = async(id) => {
    try {
      await deleteBlog({ id })
      const blogData = await getBlogs(locale)
      setBlogs(blogData.data)
    } catch (err) {
      setError(err.message || 'An error occurred');
    }    
    
  }

  const handleSubmit = async (e, formData) => {
    e.preventDefault();
    try {
      const isEdit = Boolean(getEntityId(formData))
      // The URL needs the slug the post had when it was loaded, not an edited one.
      const result = isEdit
        ? await updateBlog(formData, currentItem.slug)
        : await createBlog(formData)

      if (!result?.success) {
        setError(result?.error || 'Kaydedilemedi. Oturumun süresi dolmuş olabilir; yeniden giriş yap.')
        return
      }

      setError('')
      setIsOpen(false);

      const blogData = await getBlogs(locale);
      setBlogs(blogData.data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (fetchError) {
    return <div>Error: {fetchError}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Blogları yönet</h1>
      <button
        onClick={() => addItem()}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded"
      >
        Add New
      </button>      
      <div className="flex flex-col gap-4">
        {Array.isArray(blogs) && blogs.length > 0 ? (
          blogs.map((item, i) => (
            <div
              key={i}
              className="p-4 border-2 border-black flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col">
                <h6 className="font-bold">{item.title}</h6>
                <p>{item.summary}</p>
              </div>

              <div className="flex flex-col gap-2 text-white">
                <button
                  onClick={() => updateItem(item)}
                  className="bg-[--commerce] p-2"
                >
                  düzenle
                </button>
                <button onClick={()=>deleteItem(getEntityId(item))} className="bg-[--service] p-2">sil</button>
              </div>
            </div>
          ))
        ) : (
          <p>No data</p>
        )}
      </div>

      {isOpen && currentItem && (
        <PopUpBlog
          setIsOpen={setIsOpen}
          item={currentItem}
          handleSubmit={handleSubmit}
          error={error}          
        />
      )}
    </div>
  );
}
