import { SquareArrowOutUpRight } from "lucide-react";
import { useBlogById } from "../hooks/hooks";
import { Badge } from "./ui/badge";

const BlogDetails = ({ id }: { id: string }) => {
  const { data: blog, isLoading, error } = useBlogById(id);

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error loading blog details</p>}
      {blog && (
        <div>
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-64 object-cover rounded-md mb-4"
          />
          <h1 className="text-4xl font-bold mb-5 mt-5">{blog.title}</h1>
          <p className="bg-purple-700 text-white w-36 px-3 py-1 rounded-md flex items-center justify-between mb-5"><SquareArrowOutUpRight size={20} /> Share Article</p>
          <div className="flex items-center justify-between bg-gray-100 px-20 mb-8">
            <div className="flex flex-col items-center justify-center my-4 gap-2">
              <p className="text-center">Category</p>
              <div>
                {blog.category.map((item) => (
                  <Badge
                    key={item}
                    className="mr-2 px-2 py-1 rounded font-semibold"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="text-gray-600 my-4 flex flex-col items-center justify-center gap-2">
              <p>Date</p>
              <p className="font-bold">
              {new Date(blog.date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <p className="mb-4 font-semibold">{blog.description}</p>
          <p>{blog.content}</p>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
