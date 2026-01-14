import User from "../../../db/model/userModel.js";

export const signup = async (userData) => {
    const { name, email, password, role } = userData;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        throw new Error("Email already exists!");
    }

    const newUser = await User.build({
        name,
        email,
        password: password,
        role: role || "user",
    });
    await newUser.save();
    return newUser
};

export const updateUser = async (id, data) => {
    const [user] = await User.upsert(
        { id, ...data },
        { validate: false, returning: true }
    );
    return user;
};


export const findUserByEmail = async (email) => {
    return await User.findOne({
        where: { email }
    });
};

export const findUserByPK = async (id) => {
    return await User.findByPk(id, {
        attributes: { exclude: ["role"] }
    });
};



