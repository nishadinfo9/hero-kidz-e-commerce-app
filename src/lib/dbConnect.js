import { MongoClient, ServerApiVersion } from "mongodb";

export const collections = {
  PRODUCTS: "products",
};

const uri = process.env.URI;
const dbname = process.env.DB_NAME;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export const dbConnect = (collectionName) => {
  return client.db(dbname).collection(collectionName);
};
