import { useDispatch, useSelector } from "react-redux";
import {
  setCredentials,
  logout as logoutAction,
  updateUser,
  selectCurrentUser,
  selectIsAuthenticated,
} from "./authSlice";
import {
  useLoginMutation,
  useRegisterMutation,
  useUpdateMeMutation,
} from "./queries";
import { disconnectSocket } from "../../shared/api/socket";

export function useAuth() {
  const dispatch = useDispatch();

  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const updateMeMutation = useUpdateMeMutation();

  const login = (credentials: { email: string; password: string }) =>
    loginMutation.mutateAsync(credentials).then((data) => {
      dispatch(setCredentials(data));
      return data;
    });

  const register = (payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) =>
    registerMutation.mutateAsync(payload).then((data) => {
      dispatch(setCredentials(data));
      return data;
    });

  const logout = () => {
    disconnectSocket();
    dispatch(logoutAction());
  };

  const updateProfile = (payload: Record<string, unknown>) =>
    updateMeMutation.mutateAsync(payload).then((data) => {
      dispatch(updateUser({ name: data.name, email: data.email }));
      return data;
    });

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isUpdatingProfile: updateMeMutation.isPending,
    loginError: loginMutation.error?.response?.data?.message,
    registerError: registerMutation.error?.response?.data?.message,
    updateProfileError: updateMeMutation.error?.response?.data?.message,
    updateProfileSuccess: updateMeMutation.isSuccess,
  };
}
