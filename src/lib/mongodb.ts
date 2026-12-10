import { MongoClient } from "mongodb";

// 개발 모드에서는 파일이 바뀔 때마다 모듈이 다시 실행되므로,
// 연결을 전역에 보관해 매번 새 연결이 쌓이지 않게 한다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비워 둔다
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** 링크별 클릭 수 문서: { _id: 링크 id, count: 클릭 수 } */
export type ClickDoc = { _id: string; count: number };

export async function getClicksCollection() {
  const client = await getClient();
  return client.db("linktree").collection<ClickDoc>("clicks");
}
