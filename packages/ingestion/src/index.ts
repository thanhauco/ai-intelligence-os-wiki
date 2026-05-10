/**
 * @wiki/ingestion Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/ingestion",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/ingestion!");
};
