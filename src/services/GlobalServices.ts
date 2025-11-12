import {MoviesBannar} from "../@types/ApiResponses"
import { ApiNames } from "../constants/ApiNames"
import { apiRequest } from "./NetworkServices"

export const getCategoryService=async()=>{
    let endpoint=ApiNames.movies;
    let {data}:{data:MoviesBannar}=await apiRequest(endpoint,"GET")
    return data
}