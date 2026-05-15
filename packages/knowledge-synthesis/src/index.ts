/**
 * @wiki/knowledge-synthesis Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/knowledge-synthesis",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/knowledge-synthesis!");
};
