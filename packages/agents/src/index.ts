/**
 * @wiki/agents Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/agents",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/agents!");
};
