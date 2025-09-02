import { registerApplication, start } from "single-spa";

registerApplication(
    'mfe1', // 1. The name from the import map
    () => System.import('mfe1'), // 2. The loading function
    (location) => location.pathname.startsWith('') // 3. The activity function
);

start({
  urlRerouteOnly: true,
});
