import { createApi } from "@/libs/api";
import { Post } from "@/types/Post";
import axios from "axios";

const api = createApi();

export const getAllPosts = async () => {
  try {
    const posts = await api.get<Post[]>("/posts");
    return posts.data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      alert("Não foi possivel pegar os posts");
    }
  }
};

export const getPostById = async (id: number) => {
  try {
    const post = await api.get<Post>(`/posts/${id}`);
    return post.data;
  } catch (err) {
    alert("Não foi possivel pegar o post especifico");
  }
};
