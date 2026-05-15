/**
 * @wiki/markdown-engine Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/markdown-engine",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/markdown-engine!");
};
