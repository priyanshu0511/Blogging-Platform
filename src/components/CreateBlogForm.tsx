import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import type { Blog } from "../types/Blog";
import { createBlog } from "../api/api";

type CreateBlogPayload = Omit<Blog, "id">;

export const CreateBlogForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("");

  const createBlogMutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      onSuccess?.();
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newBlog: CreateBlogPayload = {
      title,
      description,
      content,
      coverImage,
      category: category
        .split(",")
        .map(tag => tag.trim())
        .filter(Boolean),
      date: new Date().toISOString(),
    };

    createBlogMutation.mutate(newBlog);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <Input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <Input
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <Input
        type="url"
        placeholder="Cover image URL"
        value={coverImage}
        onChange={(e) => setCoverImage(e.target.value)}
      />

      <Input
        placeholder="Tags (comma separated)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <Button type="submit" disabled={createBlogMutation.isPending}>
        {createBlogMutation.isPending ? "Creating..." : "Create Blog"}
      </Button>

      {createBlogMutation.isError && (
        <p className="text-sm text-red-500">Failed to create blog</p>
      )}
    </form>
  );
};
