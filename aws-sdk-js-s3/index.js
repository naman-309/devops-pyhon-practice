// 1. .env file ke andar likhe keys ko process.env mein load karne ke liye (taaki secret keys code mein hardcoded na hon)
import "dotenv/config";

// 2. AWS S3 ke saath baat karne ke liye zaroori tools import kiye
import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";

// 3. S3Client banaya — yeh woh helper hai jo AWS ko request bhejta hai; region aur keys batana zaroori hai
const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

// 4. 'async' isliye liya kyunki AWS se data aane mein thoda time lagta hai, aur 'await' se hum tab tak rukte hain
async function listMyBuckets() {
    try {
        // 5. "Mujhe mere buckets dikhao" wali request tayar ki
        const command = new ListBucketsCommand({});

        // 6. Request AWS ko bheji aur jawab ka intezar kiya
        const response = await s3Client.send(command);

        // 7. Sirf bucket ke naam nikaale taaki output padhne mein aasan rahe
        const bucketNames = response.Buckets.map((bucket) => bucket.Name);
        console.log("Buckets:", bucketNames);
    } catch (error) {
        // 8. Agar internet, key ya permission mein kuch galat ho to crash hone ke bajaye error message dikhaye
        console.error("Error:", error.message);
    }
}

// 9. Upar likhe function ko chalaya
listMyBuckets();