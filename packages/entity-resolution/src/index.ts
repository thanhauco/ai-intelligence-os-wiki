/**
 * @wiki/entity-resolution Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/entity-resolution",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/entity-resolution!");
};
