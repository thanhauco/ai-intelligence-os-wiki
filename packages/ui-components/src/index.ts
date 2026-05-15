/**
 * @wiki/ui-components Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/ui-components",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/ui-components!");
};
