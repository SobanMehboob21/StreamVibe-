import axios from "axios";
import { base_url } from "../utils/config";

export const GetRequest = async (endpoint: string) => {
  try {
    const res = await axios({
      url: `${base_url}${endpoint}`,
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Connection: "close",
        Authorization: "Bearer ",
      },
    });
    return res;
  } catch (error) {
    console.log(error, "error in network srvises file");
  }
};

export const PostRequest = async (endpoint: string, data: {}) => {
  try {
    const postRes = await axios({
      url: `${base_url}${endpoint}`,
      method: "POST",
      headers: {
        "Content-Type": "application/josn",
        connection: "close",
        Authorization: "Bearer ",
      },
      data: data,
    });
    return postRes;
  } catch (error) {
    console.log(error, "error in postReq from network srvicess");
  }
};

export const apiRequest = async (
  endpoint: string,
  method: string,
  data?: any
) => {
  const isFormData = data instanceof FormData;
  const headers: any = {
    Authorization: "Bearer ",
  };
  if (!isFormData) {
    headers["content-Type"] = "application/json";
  }
  const response = await axios({
    url: `${base_url}${endpoint}`,
    method: method,
    headers: headers,
    data: data,
  });
  return response;
};
