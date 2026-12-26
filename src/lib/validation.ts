export const emailRules = {
  required: "Email is required",
  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter valid email" },
};

export const usernameRules = {
  required: "Username is required",
  minLength: { value: 3, message: "Username must be at least 3 characters" },
  maxLength: { value: 20, message: "Username must be at most 20 characters" },
};

// Without `required`: optional in Settings, required in Sign Up
export const passwordRules = {
  minLength: { value: 6, message: "Password must be at least 6 characters" },
  maxLength: { value: 40, message: "Password must be at most 40 characters" },
};

export const imageUrlRules = {
  pattern: { value: /^https?:\/\/\S+$/, message: "Please enter valid URL" },
};
