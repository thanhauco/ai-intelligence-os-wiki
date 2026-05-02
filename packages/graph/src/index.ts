/**
 * @wiki/graph Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/graph",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/graph!");
};
