import gerar from "../netlify/functions/generate.mjs";

export default {
    fetch(request) {
        return gerar(request);
    }
};
