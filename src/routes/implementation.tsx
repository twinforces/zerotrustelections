import { createFileRoute } from "@tanstack/react-router";
import { ImplementationPage } from "@/components/implementation-page";
import { Shell } from "@/components/site-chrome";

export const Route = createFileRoute("/implementation")({
  head: () => ({
    meta: [
      { title: "Implementation · Continuous Audit Election Infrastructure" },
      {
        name: "description",
        content:
          "What four weeks of zero-trust election software actually shipped, and what is stalled for lack of funds.",
      },
    ],
  }),
  component: ImplementationRoute,
});

function ImplementationRoute() {
  return (
    <Shell>
      <ImplementationPage />
    </Shell>
  );
}
