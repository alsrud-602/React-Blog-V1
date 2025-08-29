//전역 상태 관리(유저)

// 1. 초기상태
const initialState = {
  isLogin: false,
  jwt: "",
};

// 2. 리듀서(reducer - 줄이는것)
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        isLogin: true,
        jwt: action.jwt,
      };
    case "LOGOUT":
      return {
        isLogin: false,
        jwt: "",
      };
    default:
      return state;
  }
};

// 3. 액션 정의
export function login(jwt) {
  //export를 적으면 외부에서 접근 가능
  return {
    type: "LOGIN",
    jwt: jwt,
  };
}

export function logout() {
  //export를 적으면 외부에서 접근 가능
  return {
    type: "LOGOUT",
  };
}

export default reducer;
