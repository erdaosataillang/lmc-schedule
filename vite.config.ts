import {defineConfig} from "vite";import react from "@vitejs/plugin-react";import path from "node:path";
export default defineConfig({base:process.env.VITE_BASE_PATH||"/lmc-schedule/",plugins:[react()],resolve:{alias:{"@":path.resolve(import.meta.dirname,".")}},server:{host:"127.0.0.1",port:5173,strictPort:true,watch:{usePolling:true}},build:{outDir:"dist"}});
