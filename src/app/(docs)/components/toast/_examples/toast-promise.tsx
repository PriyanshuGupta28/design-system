"use client";

import {
  Button,
  ToastList,
  ToastProvider,
  ToastViewport,
  useToastManager,
} from "@/components";

/** Stands in for a network request. */
function fakeRequest(succeeds: boolean) {
  return new Promise<{ name: string }>((resolve, reject) => {
    setTimeout(
      () => (succeeds ? resolve({ name: "Q3 report" }) : reject(new Error("Network error"))),
      2000,
    );
  });
}

function PromiseButtons() {
  const toastManager = useToastManager();

  const run = (succeeds: boolean) =>
    toastManager
      .promise(fakeRequest(succeeds), {
      loading: "Saving changes…",
      success: (result) => ({
        title: "Saved",
        description: `${result.name} is up to date.`,
      }),
      error: (error: Error) => ({
        title: "Couldn't save",
        description: error.message,
      }),
    })
      // promise() hands back the original promise, so a failure would also
      // surface as an unhandled rejection. The toast already reports it.
      .catch(() => undefined);

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onClick={() => run(true)}>Save (succeeds)</Button>
      <Button variant="secondary" onClick={() => run(false)}>
        Save (fails)
      </Button>
    </div>
  );
}

export function ToastPromiseExample() {
  return (
    <ToastProvider>
      <PromiseButtons />
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  );
}
