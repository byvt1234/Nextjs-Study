import TodoList from "@/components/TodoList";

export default function TodoPage() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-4 py-16 font-sans dark:bg-black">
      <main className="w-full max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Todo
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            할 일을 추가하고 완료 체크, 삭제할 수 있습니다.
          </p>
        </header>
        <div className="flex justify-center">
          <TodoList />
        </div>
      </main>
    </div>
  );
}
