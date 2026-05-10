/**
 * @wiki/memory Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/memory",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/memory!");
};
