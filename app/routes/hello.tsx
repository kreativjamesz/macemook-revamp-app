import type { Route } from "./+types/hello";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Hello" }, { name: "description", content: "Hello" }];
}

const hello = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Hello PAge</h1>
    </div>
  );
};

export default hello;
