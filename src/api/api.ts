import type { Blog } from "../types/Blog";

const baseURL="http://localhost:3001/blogs";

export const getBlogs=async ():Promise<Blog[]>=>{
    const response=await fetch(baseURL);
    if(!response.ok){
        throw new Error("Failed to fetch blogs");
    }
    const data=await response.json();
    return data;
}

export const getBlogById=async (id:string):Promise<Blog>=>{
    const response=await fetch(`${baseURL}/${id}`);
    if(!response.ok){
        throw new Error("Failed to fetch blog");
    }
    const data=await response.json();
    return data;
}

export const createBlog=async (blog:Omit<Blog,'id'>):Promise<Blog>=>{
    const response=await fetch(baseURL,{
        method:'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blog)
    });
    if(!response.ok){
        throw new Error("Failed to create blog");
    }
    const data=await response.json();
    return data;
}
