import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Hello World" }] }),
  component: Home,
});

function Home() {
  return <h1>Hello World</h1>;
}