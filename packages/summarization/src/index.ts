/**
 * @wiki/summarization Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/summarization",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/summarization!");
};
