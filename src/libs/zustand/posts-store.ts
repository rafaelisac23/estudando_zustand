import { getAllPosts, getPostById } from "@/services/posts";
import { Post } from "@/types/Post";
import { create } from "zustand";

type PostStore = {
  posts: Post[];
  post: Post | undefined;
  loading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  fetchById: (id: number) => Promise<void>;
  clearPost: () => void;
};

export const usePostStore = create<PostStore>((set) => ({
  posts: [],
  loading: false,
  error: null,
  post: undefined,

  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const gettedposts = await getAllPosts();
      if (gettedposts) {
        set({ posts: gettedposts, loading: false });
      }
    } catch (err) {
      set({ error: "Erro ao buscar posts", loading: false });
    }
  },

  fetchById: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const task = await getPostById(id);

      if (!task) {
        throw new Error("Não foi possivel encontrar a task");
        return;
      }

      set({ loading: false, error: null, post: task });
    } catch (err: any) {
      const error = err as Error;
      alert(error.message);
    }
  },
  clearPost: () => {
    set({ post: undefined });
  },
}));

// PRA VOCE DO FUTURO QUE ESTA VENDO ISSO AGORA, AGRADEÇA AO SEU ESFORÇO POR DESCOBRIR ISSO AQUI, O MÂO NA RODA
