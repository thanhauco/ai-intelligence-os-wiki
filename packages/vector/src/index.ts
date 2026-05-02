/**
 * @wiki/vector Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/vector",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/vector!");
};
