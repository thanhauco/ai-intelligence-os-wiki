/**
 * @wiki/rag Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/rag",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/rag!");
};
