import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role }, // payload
    process.env.JWT_SECRET || "secret", // secret key
    { expiresIn: "30d" } // token validity
  );
};

export default generateToken;
