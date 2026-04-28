/**
 * @wiki/core Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/core",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/core!");
};
