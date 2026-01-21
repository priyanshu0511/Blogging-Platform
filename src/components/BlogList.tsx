import { useBlogs } from "../hooks/hooks";
import BlogCard from "./BlogCard";
import type { Blog } from "../types/Blog";

type BlogListProps = {
    onSelect: (id: string) => void;
    selectedId: string;
}

const BlogList = ({onSelect, selectedId}: BlogListProps) => {
  const { data: blogs, isLoading, error } = useBlogs();

  return (
    <div>
         <p className="text-lg px-5 mb-5 font-semibold">Latest articles</p>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error loading blogs</p>}
      {blogs &&
        blogs.map((blog: Blog) => {
          return (
            <div className={`mt-4 ${selectedId === blog.id ? "border-purple-700 border-l-8" : ""}`} onClick={() => onSelect(blog.id)}>
                <BlogCard blog={blog} key={blog.id} />
            </div>
          )
        })}
    </div>
  );
};

export default BlogList;
