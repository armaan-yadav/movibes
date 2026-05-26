import privateClient from "../client/private.client.js";
import publicClient from "../client/public.client.js";

const userEndpoints = {
    signin: "user/signin",
    signup: "user/signup",
    getInfo: "user/info",
    passwordUpdate: "user/update_password",
}

const userApi = {
    signin: async ({ username, password}) => {
        try {
            const response = await  publicClient.post(
                userEndpoints.signin,
                { username, password }
            );

            return { response }
        } catch (err) {
            console.error('Error in userApi.signin:', err);
      
            // Log the error for server-side debugging
            // You may want to log more details like stack trace, request payload, etc.
      
            // Return an error response with more details
            return {
              err: {
                status: err.response?.status || 500,
                message: err.message || 'Internal Server Error',
                data: err.response?.data || null,
              },
            };
          }
    },
    signup: async ({ username, password, confirmPassword, displayName }) => {
        try {
          console.log("send signup request");
          const response = await publicClient.post(
            userEndpoints.signup,
            { username, password, confirmPassword, displayName }
          );
    
          console.log("signup response", response);
          return { response };
        } catch (err) {
          console.error("signup error", err);
          return { err };
        }
      },
    getInfo: async () => {
        try {
            const response = await privateClient.get(userEndpoints.getInfo);

            return { response };
        } catch (err) { return { err }; }
    },
    passwordUpdate: async ({ password, newPassword, confirmNewPassword}) => {
        try {
            const response = await privateClient.put(
                userEndpoints,
                { password, newPassword, confirmNewPassword}
            )

            return { response }
        } catch (err) { return { err }; }
    }
};

export default userApi;