import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Hello World" }] }),
  component: Home,
});

function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1>Hello World</h1>
    </div>
  );
}