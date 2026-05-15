/**
 * @wiki/analytics Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/analytics",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/analytics!");
};
