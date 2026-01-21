import { useQuery } from "@tanstack/react-query"
import { getBlogById, getBlogs } from "../api/api"


export const useBlogs=()=>{
    return useQuery({
        queryKey:['blogs'],
        queryFn: getBlogs
    })
}

export const useBlogById=(id:string)=>{
    return useQuery({
        queryKey:['blog',id],
        queryFn:()=>getBlogById(id)
    })
}
