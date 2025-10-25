import bcrypt from "bcryptjs";

export class User {
  constructor(email, password, name) {
    this.email = email;
    this.password = password;
    this.name = name;
    this.createdAt = new Date();
  }

  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 12);
  }

  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }

  toJSON() {
    return {
      email: this.email,
      name: this.name,
      createdAt: this.createdAt,
    };
  }
}
