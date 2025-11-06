import { persist } from "zustand/middleware";

const authSlice = persist(
  (set, get) => {
    const showAuthModal = {
      authModal: null,
      setAuthModal: (res) => {
        set(() => ({ authModal: res }));
      },
      hideAuthModal: () => {
        set(() => ({ authModal: null }));
      },
    };

    // change form from sign in to sign up
    const changeAuthForm = {
      changeForm: true,
      setChangeForm: () => set((state) => ({ changeForm: !state.changeForm })),
    };

    const forgotPasswordForm = {
      showForgotPasswordForm: false,
      setShowForgotPasswordForm: () => {
        set((state) => ({
          showForgotPasswordForm: !state.showForgotPasswordForm,
        }));
      },
    };

    const forgotPasswordInput = {
      forgotPasswordEmail: "",
      setForgotPasswordEmail: (e) => {
        const email = e.target.value.trim();
        set(() => ({ forgotPasswordEmail: email }));
      },
      resetForgotPasswordEmail: () => {
        set(() => ({ forgotPasswordEmail: "" }));
      },
    };

    const changeToNewPasswordForm = {
      showNewPasswordForm: false,
      setShowNewPasswordForm: () => {
        set((state) => ({
          showNewPasswordForm: !state.showNewPasswordForm,
        }));
      },
    };

    const newPasswordInputForm = {
      newPasswordInput: {
        email: "",
        code: "",
        password: "",
        confirmPassword: "",
      },
      setNewPasswordEmail: (email) => {
        set((state) => ({
          newPasswordInput: {
            ...state.newPasswordInput,
            email,
          },
        }));
      },
      setNewPasswordInput: (e) => {
        const { name, value } = e.target;
        set((state) => ({
          newPasswordInput: {
            ...state.newPasswordInput,
            [name]:
              name === "password" || name === "confirmPassword"
                ? value.trim()
                : value.trim().toLowerCase(),
          },
        }));
      },
      resetNewPasswordInput: () => {
        set(() => ({
          newPasswordInput: {
            email: "",
            password: "",
            confirm_password: "",
          },
        }));
      },
    };

    const forgotPasswordError = {
      forgotPasswordError: null,
      setForgotPasswordError: (res) => {
        set(() => ({ forgotPasswordError: res }));
      },
      resetForgotPasswordError: () => {
        set(() => ({ forgotPasswordError: null }));
      },
      newPasswordInputError: null,
      setNewPasswordInputError: (res) => {
        set(() => ({
          newPasswordInputError: {
            ...res,
          },
        }));
      },
      resetNewPasswordInputError: () => {
        set(() => ({ newPasswordInputError: null }));
      },
    };

    // sign in form input date and all sign in form related setters
    const signInForm = {
      userSignIn: {
        email: "",
        password: "",
        rememberMe: false,
      },
      setUserSignIn: (e) => {
        const { name, value, type, checked } = e.target;

        set((state) => ({
          userSignIn: {
            ...state.userSignIn,
            [name]: type === "checkbox" ? checked : value.trim(),
          },
        }));
      },
      resetUserSignIn: () => {
        set((state) => ({
          userSignIn: {
            ...state.userSignIn,
            email: "",
            password: "",
            rememberMe: false,
          },
        }));
      },

      resetPassword: () => {
        set((state) => ({
          userSignIn: {
            ...state.userSignIn,
            password: "",
          },
        }));
      },
      signInFormErrors: null,
      setSignInFormErrors: (res) => {
        set((state) => ({ ...state.signInFormErrors, signInFormErrors: res }));
      },
      resetSignInFormErrors: () => {
        set(() => ({ signInFormErrors: null }));
      },
    };

    // sign up form input date and all sign up form related setters
    const signUpForm = {
      userSignUp: {
        email: "",
        password: "",
        confirmPassword: "",
        isAgree: false,
      },

      setUserSignUp: (e) => {
        const { name, value, type, checked } = e.target;
        set((state) => ({
          userSignUp: {
            ...state.userSignUp,
            [name]: type === "checkbox" ? checked : value.trim(""),
          },
        }));
      },

      showTermsAndConditions: false,
      setShowTermsAndConditions: (value) => {
        set(() => ({
          showTermsAndConditions: value,
        }));
      },

      setAgreement: (value) => {
        set((state) => ({
          userSignUp: {
            ...state.userSignUp,
            isAgree: value,
          },
        }));

        if (get().userSignUp.isAgree) {
          return get().setShowTermsAndConditions(false);
        }
      },

      resetUserSignUp: () => {
        set((state) => ({
          userSignUp: {
            ...state.userSignUp,
            email: "",
            password: "",
            confirmPassword: "",
            isAgree: false,
          },
        }));
      },
      signUpFormErrors: null,
      setSignUpFormErrors: (res) => {
        set((state) => ({ ...state.signUpFormErrors, signUpFormErrors: res }));
      },
      resetSignUpFormErrors: () => {
        set(() => ({ signUpFormErrors: null }));
      },
    };

    return {
      ...showAuthModal,
      ...changeAuthForm,
      ...forgotPasswordForm,
      ...forgotPasswordInput,
      ...changeToNewPasswordForm,
      ...newPasswordInputForm,
      ...forgotPasswordError,
      ...signInForm,
      ...signUpForm,
    };
  },
  {
    name: "remember_email",
    partialize: (state) => {
      if (state.userSignIn.rememberMe) {
        return {
          userSignIn: {
            email: state.userSignIn.email,
            rememberMe: state.userSignIn.rememberMe,
          },
        };
      }
      return {}; // nothing saved if rememberMe is false
    },
  },
);

export default authSlice;
