/**
 * @wiki/llm Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/llm",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/llm!");
};
