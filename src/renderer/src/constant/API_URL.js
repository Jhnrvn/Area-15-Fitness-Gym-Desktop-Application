const isProd = import.meta.env.PROD;

const URL = isProd
  ? ""
  : "http://localhost:3000/";

export default URL;
