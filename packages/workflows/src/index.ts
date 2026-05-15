/**
 * @wiki/workflows Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/workflows",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/workflows!");
};
