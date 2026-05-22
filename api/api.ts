import { axiosInstance } from "./axios";
import { ILogin,} from "./interface";


export const Login = (body: ILogin) => {
    return axiosInstance().post("/api/admin/login", body);
}

export const AddDeposit = (body: any) => {
    return axiosInstance().post("/api/user/add-deposit", body);
}

