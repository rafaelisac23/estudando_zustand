"use client";
import { usePostStore } from "@/libs/zustand/posts-store";
import { useEffect, useState } from "react";

const Page = () => {
  const { posts, error, loading, post, fetchPosts, fetchById, clearPost } =
    usePostStore();

  const [taskId, setTaskId] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const getPost = (id: string) => {
    if (!id) return console.log("Adcione um id ao campo");

    const numericId = Number(id);

    if (Number.isNaN(numericId)) return console.log("Não é um numero valido");

    fetchById(numericId);
  };

  if (loading) return <p>Carregando....</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1>Minha lista de posts</h1>

      <div className="flex p-2 gap-2 ">
        <input
          type="text"
          onChange={(e) => setTaskId(e.target.value)}
          className="bg-white text-black"
        />
        <button onClick={() => getPost(taskId as string)}>Pesquisar</button>
        <button onClick={() => clearPost()}>Limpar</button>
      </div>

      <ul>
        {post && (
          <li>
            id:{post.id} , title: {post.title}
          </li>
        )}

        {!post &&
          posts &&
          posts.map((post) => (
            <li key={post.id}>
              id:{post.id} , title: {post.title}
            </li>
          ))}
      </ul>
    </div>
  );
};
export default Page;
