import { Card, CardDescription, CardHeader, CardTitle } from './ui/card'
import type { Blog } from '../types/Blog'

type BlogCardProps = {
    blog: Blog
}

const BlogCard = ({blog}: BlogCardProps) => {

    if(!blog){
        return;
    }

    const blogDate = new Date(blog.date).toLocaleDateString();

  return (
    <div>
        <Card className='hover:shadow-lg hover:cursor-pointer'>
            <CardHeader className='flex justify-between'>
                <CardDescription className='text-xs'>{blog.category[0]}</CardDescription>
                <CardDescription className='text-xs'>{blogDate}</CardDescription>
            </CardHeader>
            <CardTitle className='px-5'>{blog.title}</CardTitle>
            <CardDescription className='px-5'>{blog.description}</CardDescription>
        </Card>
    </div>
  )
}

export default BlogCard