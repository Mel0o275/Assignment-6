import bootstrap from "./app.js";
import { connectDB, sequelize } from "./db/connection.js";
import Comment from "./db/model/comment.js";
import Post from "./db/model/postModel.js";
import User from "./db/model/userModel.js";
import "./db/model/relations.js";
bootstrap();
const startServer = async () => {
    await connectDB();
    await sequelize.sync();
    console.log("All models synchronized");
};

startServer();
