import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/implementation")({
  beforeLoad: () => {
    throw redirect({ href: "https://twinforces.github.io/zte/" });
  },
});
